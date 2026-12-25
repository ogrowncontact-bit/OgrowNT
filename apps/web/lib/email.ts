import os from "node:os";
import path from "node:path";
import { GmailProvider, LocalProvider, ResendProvider, type EmailProvider } from "@inner/email";

let provider: EmailProvider | undefined;

/**
 * Wraps a provider so a send can never throw. Email is a courtesy channel:
 * a failed send must not stop a paid report from being generated and shown
 * (the web report page is the primary delivery).
 */
function safe(inner: EmailProvider): EmailProvider {
  return {
    name: inner.name,
    async send(params) {
      try {
        return await inner.send(params);
      } catch (error) {
        console.warn(`[email:${inner.name}] send failed`, error);
        return { ok: false };
      }
    },
  } as EmailProvider;
}

export function getEmailProvider(): EmailProvider {
  if (provider) return provider;

  const gmailUser = process.env.GMAIL_USER;
  const gmailPassword = process.env.GMAIL_APP_PASSWORD;
  if (gmailUser && gmailPassword) {
    provider = safe(new GmailProvider(gmailUser, gmailPassword));
    return provider;
  }

  const apiKey = process.env.RESEND_API_KEY;
  // Without a verified domain Resend only delivers from its shared test
  // address (and only to the account owner). Set RESEND_FROM_ADDRESS once a
  // custom domain is verified.
  const fromAddress = process.env.RESEND_FROM_ADDRESS || "INNER <onboarding@resend.dev>";

  if (apiKey) {
    provider = safe(new ResendProvider(apiKey, fromAddress));
    return provider;
  }

  console.warn("[email] No RESEND_API_KEY configured — using LocalProvider (dev only).");
  const dir = process.env.VERCEL ? path.join(os.tmpdir(), "inner-emails") : path.join(process.cwd(), ".local-emails");
  provider = safe(new LocalProvider(dir));
  return provider;
}
