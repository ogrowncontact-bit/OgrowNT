import Anthropic from "@anthropic-ai/sdk";
import { reportAiCall } from "./telemetry";

/**
 * Every AI module in this package goes through here, and every call is
 * try/catch-wrapped so a missing key, a network failure, or a malformed
 * response degrades to `{ ok: false }` rather than throwing — nothing in
 * apps/web is allowed to assume the AI is reachable. See
 * docs/ARCHITECTURE.md §4 ("AI must never be the only source of truth").
 */
export const MODELS = {
  /** Question AI, Response AI — fast/cheap, sits in the live conversation's critical path. */
  fast: "claude-haiku-4-5-20251001",
  /** Profile AI, (later) Report AI — generation quality matters more than latency. */
  quality: "claude-sonnet-5",
} as const;

let client: Anthropic | null | undefined;
let forceFallback = false;

/**
 * Admin emergency control (FASE 33 §EMERGENCY CONTROLS) — lets apps/web force
 * every AI module to its deterministic fallback without a redeploy. This
 * package stays DB-free by design (§4), so apps/web owns reading the actual
 * admin-set flag and calling this once per request that might touch AI; the
 * value itself is process-global, which is correct here since it always
 * reflects the same single admin-configured switch, not per-request state.
 */
export function setAiForceFallback(disabled: boolean): void {
  forceFallback = disabled;
}

/** Cloudflare Workers AI (free daily allocation) — used when CLOUDFLARE_ACCOUNT_ID + CLOUDFLARE_AI_TOKEN are set (Vercel env). */
function cloudflareConfigured(): boolean {
  return !!process.env.CLOUDFLARE_ACCOUNT_ID && !!process.env.CLOUDFLARE_AI_TOKEN;
}

/** Cloudflare first when configured (free), unless AI_PROVIDER=anthropic. */
function preferCloudflare(): boolean {
  return cloudflareConfigured() && process.env.AI_PROVIDER !== "anthropic";
}

export function isAiEnabled(): boolean {
  return !forceFallback && (!!process.env.ANTHROPIC_API_KEY || cloudflareConfigured());
}

function getClient(): Anthropic | null {
  if (forceFallback || !process.env.ANTHROPIC_API_KEY) return null;
  if (client !== undefined) return client;
  client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY! });
  return client;
}

export type StructuredResult<T> = { ok: true; data: T } | { ok: false; reason: string };

interface CallStructuredParams {
  /** Which AI module this is (§4 — "questionAI", "responseAI", "profileAI", "reportAI", "recommendationAI"), for cost/latency monitoring (§7). */
  module: string;
  model: string;
  system: string;
  userMessage: string;
  toolName: string;
  toolDescription: string;
  inputSchema: Record<string, unknown>;
  /** Requested by the call site; still capped by `ceilingTokens` (the admin's configured maxTokens) below. */
  maxTokens?: number;
  /** Admin-configured ceiling — the call site's `maxTokens` is clamped to this, never the other way around. */
  ceilingTokens?: number;
  temperature?: number;
  timeoutMs?: number;
}

/** One Claude call, forced to answer via a single tool call so the output is structured, not free-text we'd have to parse. Every call — including the no-API-key and error paths — is reported via reportAiCall() for cost/latency monitoring. */
export async function callStructured<T>(params: CallStructuredParams): Promise<StructuredResult<T>> {
  if (forceFallback) {
    const reason = "AI disabled (admin fallback switch)";
    reportAiCall({ module: params.module, model: params.model, latencyMs: 0, inputTokens: null, outputTokens: null, ok: false, errorReason: reason });
    return { ok: false, reason };
  }
  if (preferCloudflare()) {
    const viaCloudflare = await callCloudflare<T>(params);
    if (viaCloudflare.ok || !process.env.ANTHROPIC_API_KEY) return viaCloudflare;
  }
  const result = await callAnthropic<T>(params);
  if (!result.ok && cloudflareConfigured() && !preferCloudflare()) return callCloudflare<T>(params);
  return result;
}

const CF_FAST_MODEL = "@cf/meta/llama-3.1-8b-instruct-fast";
const CF_QUALITY_MODEL = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";

/** Same contract as the Claude path: one JSON object matching params.inputSchema, or { ok: false }. */
async function callCloudflare<T>(params: CallStructuredParams): Promise<StructuredResult<T>> {
  // The small model only handles internal tagging (questionAI / responseAI); anything a customer reads
  // (free result insight, observations, report) uses the large one — the small one's PT/ES is too rough.
  const isFast = params.module === "questionAI" || params.module === "responseAI";
  const model = (isFast ? process.env.CLOUDFLARE_AI_FAST_MODEL : process.env.CLOUDFLARE_AI_MODEL) || (isFast ? CF_FAST_MODEL : CF_QUALITY_MODEL);
  const start = Date.now();
  const requestedTokens = params.maxTokens ?? 512;
  const maxTokens = params.ceilingTokens ? Math.min(requestedTokens, params.ceilingTokens) : requestedTokens;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), Math.max(params.timeoutMs ?? 0, 60_000));
    const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/ai/run/${model}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.CLOUDFLARE_AI_TOKEN}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: [
          {
            role: "system",
            content:
              params.system +
              `\n\nAnswer ONLY with one JSON object (no prose, no markdown) for the action "${params.toolName}": ${params.toolDescription} ` +
              `It must match this JSON schema: ${JSON.stringify(params.inputSchema)}`,
          },
          { role: "user", content: params.userMessage },
        ],
        max_tokens: maxTokens,
        temperature: params.temperature,
        response_format: { type: "json_schema", json_schema: params.inputSchema },
      }),
      signal: controller.signal,
    });
    clearTimeout(timer);
    const latencyMs = Date.now() - start;
    const body = (await res.json().catch(() => null)) as
      | { success?: boolean; errors?: { message?: string }[]; result?: { response?: unknown; usage?: { prompt_tokens?: number; completion_tokens?: number } } }
      | null;
    const inputTokens = body?.result?.usage?.prompt_tokens ?? null;
    const outputTokens = body?.result?.usage?.completion_tokens ?? null;
    if (!res.ok || !body?.success) {
      const reason = `cloudflare ${res.status} ${body?.errors?.map((e) => e.message).join("; ") ?? ""}`.trim();
      reportAiCall({ module: params.module, model, latencyMs, inputTokens, outputTokens, ok: false, errorReason: reason });
      return { ok: false, reason };
    }
    const raw = body.result?.response;
    let data: unknown = raw;
    if (typeof raw === "string") {
      const match = raw.match(/\{[\s\S]*\}/);
      data = match ? JSON.parse(match[0]) : null;
    }
    if (!data || typeof data !== "object") {
      const reason = "cloudflare: response was not a JSON object";
      reportAiCall({ module: params.module, model, latencyMs, inputTokens, outputTokens, ok: false, errorReason: reason });
      return { ok: false, reason };
    }
    reportAiCall({ module: params.module, model, latencyMs, inputTokens, outputTokens, ok: true, errorReason: null });
    return { ok: true, data: data as T };
  } catch (error) {
    const latencyMs = Date.now() - start;
    const reason = `cloudflare: ${error instanceof Error ? error.message : "unknown error"}`;
    reportAiCall({ module: params.module, model, latencyMs, inputTokens: null, outputTokens: null, ok: false, errorReason: reason });
    return { ok: false, reason };
  }
}

async function callAnthropic<T>(params: CallStructuredParams): Promise<StructuredResult<T>> {
  const anthropic = getClient();
  if (!anthropic) {
    const reason = "AI disabled (no ANTHROPIC_API_KEY)";
    reportAiCall({ module: params.module, model: params.model, latencyMs: 0, inputTokens: null, outputTokens: null, ok: false, errorReason: reason });
    return { ok: false, reason };
  }

  const start = Date.now();
  try {
    const requestedTokens = params.maxTokens ?? 512;
    const maxTokens = params.ceilingTokens ? Math.min(requestedTokens, params.ceilingTokens) : requestedTokens;
    const response = await anthropic.messages.create(
      {
        model: params.model,
        max_tokens: maxTokens,
        temperature: params.temperature,
        system: params.system,
        messages: [{ role: "user", content: params.userMessage }],
        tools: [
          {
            name: params.toolName,
            description: params.toolDescription,
            input_schema: params.inputSchema as Anthropic.Tool.InputSchema,
          },
        ],
        tool_choice: { type: "tool", name: params.toolName },
      },
      params.timeoutMs ? { timeout: params.timeoutMs } : undefined,
    );
    const latencyMs = Date.now() - start;
    const inputTokens = response.usage?.input_tokens ?? null;
    const outputTokens = response.usage?.output_tokens ?? null;

    const toolUse = response.content.find((block) => block.type === "tool_use");
    if (!toolUse || toolUse.type !== "tool_use") {
      const reason = "Model did not return a tool_use block";
      reportAiCall({ module: params.module, model: params.model, latencyMs, inputTokens, outputTokens, ok: false, errorReason: reason });
      return { ok: false, reason };
    }
    reportAiCall({ module: params.module, model: params.model, latencyMs, inputTokens, outputTokens, ok: true, errorReason: null });
    return { ok: true, data: toolUse.input as T };
  } catch (error) {
    const latencyMs = Date.now() - start;
    const reason = error instanceof Error ? error.message : "Unknown AI error";
    reportAiCall({ module: params.module, model: params.model, latencyMs, inputTokens: null, outputTokens: null, ok: false, errorReason: reason });
    return { ok: false, reason };
  }
}
