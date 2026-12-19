import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { prisma } from "@inner/db";
import { getAssessmentConfig } from "@/lib/assessments";
import type { Lang } from "@/lib/i18n/lang";

export const runtime = "nodejs";

/**
 * A Stories-sized (1080x1920) card of someone's free result, made to be
 * screenshotted/saved and posted — the same growth loop that made quizzes
 * like the "love character test" spread. Shows only the profile name
 * (never answers or scores), so it is safe to share.
 */
const COPY: Record<Lang, { mine: string; cta: string }> = {
  en: { mine: "My pattern is", cta: "Find yours, free →" },
  pt: { mine: "Meu padrão é", cta: "Descubra o seu, grátis →" },
  es: { mine: "Mi patrón es", cta: "Descubre el tuyo, gratis →" },
};

// Short taglines for the Love quiz's 8 profiles (same lines as the Instagram carousel).
const LOVE_TAGLINES: Record<Lang, Record<string, string>> = {
  en: {
    independent_connector: "Loves for real, but needs their own space to breathe.",
    deep_connector: "When they commit, it's all in.",
    selective_heart: "Few people get in. Those who do, stay.",
    secure_explorer: "Feels at home in love — and curious about what's new.",
    careful_observer: "Watches closely before opening up.",
    reassurance_seeker: "Loves deeply and needs to feel it's mutual.",
    self_protector: "Guards their heart until it's clearly safe.",
    balanced_connector: "Closeness and space, in the right measure.",
  },
  pt: {
    independent_connector: "Ama de verdade, mas precisa do próprio espaço pra respirar.",
    deep_connector: "Quando se entrega, é por inteiro.",
    selective_heart: "Pouca gente entra. Quem entra, fica.",
    secure_explorer: "Se sente em casa no amor — e curioso(a) pelo novo.",
    careful_observer: "Observa muito antes de se abrir.",
    reassurance_seeker: "Ama muito e precisa sentir que é recíproco.",
    self_protector: "Guarda o coração até ter certeza de que é seguro.",
    balanced_connector: "Proximidade e espaço, na medida certa.",
  },
  es: {
    independent_connector: "Ama de verdad, pero necesita su propio espacio para respirar.",
    deep_connector: "Cuando se entrega, es por completo.",
    selective_heart: "Entra poca gente. Quien entra, se queda.",
    secure_explorer: "Se siente en casa en el amor — y con curiosidad por lo nuevo.",
    careful_observer: "Observa mucho antes de abrirse.",
    reassurance_seeker: "Ama mucho y necesita sentir que es mutuo.",
    self_protector: "Guarda el corazón hasta estar seguro/a de que es seguro.",
    balanced_connector: "Cercanía y espacio, en su justa medida.",
  },
};

const FONT_DIR = path.join(process.cwd(), "assets/fonts");
let fontsPromise: Promise<{ serif: Buffer; sans: Buffer; sansBold: Buffer }> | null = null;
function loadFonts() {
  fontsPromise ??= Promise.all([
    readFile(path.join(FONT_DIR, "dm-serif-display-latin-400-normal.woff")),
    readFile(path.join(FONT_DIR, "dm-sans-latin-400-normal.woff")),
    readFile(path.join(FONT_DIR, "dm-sans-latin-600-normal.woff")),
  ]).then(([serif, sans, sansBold]) => ({ serif, sans, sansBold }));
  return fontsPromise;
}

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const url = new URL(request.url);
  const langParam = url.searchParams.get("lang");
  const lang: Lang = langParam === "pt" || langParam === "es" ? langParam : "en";

  const session = await prisma.assessmentSession.findUnique({ where: { id } });
  if (!session) return new Response("Not found", { status: 404 });
  const result = await prisma.profileResult.findUnique({ where: { assessmentSessionId: id } });
  if (!result) return new Response("Not found", { status: 404 });
  const config = await getAssessmentConfig(session.sourceSlug, lang);
  if (!config) return new Response("Not found", { status: 404 });

  const profile = config.profiles.find((p) => p.key === result.primaryProfileKey);
  const name = profile?.name ?? "";
  const tagline = session.sourceSlug === "love" ? LOVE_TAGLINES[lang][result.primaryProfileKey] ?? "" : "";
  const host = url.host.replace(/^www\./, "");
  const quizUrl = `${host}/${session.sourceSlug}${lang === "en" ? "" : `?lang=${lang}`}`;
  const { serif, sans, sansBold } = await loadFonts();
  const c = COPY[lang];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#fbefea",
          padding: "200px 110px 180px",
          fontFamily: "DM Sans",
          color: "#3b1f2b",
        }}
      >
        <svg width="360" height="240" viewBox="0 0 360 240">
          <circle cx="215" cy="120" r="115" fill="#f6c9c4" />
          <circle cx="135" cy="120" r="107" fill="none" stroke="#d1434f" strokeWidth="16" />
        </svg>
        <div style={{ marginTop: 90, fontSize: 40, fontWeight: 600, color: "#d1434f", letterSpacing: 4 }}>
          {config.name.toUpperCase()}
        </div>
        <div style={{ marginTop: 50, fontSize: 56, color: "#5e3c4a" }}>{c.mine}</div>
        <div style={{ marginTop: 20, fontFamily: "DM Serif Display", fontSize: 128, lineHeight: 1.08 }}>{name}</div>
        {tagline ? <div style={{ marginTop: 50, fontSize: 54, lineHeight: 1.35, color: "#5e3c4a" }}>{tagline}</div> : null}
        <div style={{ flexGrow: 1 }} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              background: "#d1434f",
              color: "#fff",
              borderRadius: 999,
              padding: "30px 60px",
              fontSize: 48,
              fontWeight: 600,
            }}
          >
            {c.cta}
          </div>
          <div style={{ marginTop: 34, fontSize: 40, color: "#7a5a68" }}>{quizUrl}</div>
          <div style={{ marginTop: 10, fontSize: 40, color: "#7a5a68" }}>@inner.quiz</div>
        </div>
      </div>
    ),
    {
      width: 1080,
      height: 1920,
      fonts: [
        { name: "DM Serif Display", data: serif, weight: 400, style: "normal" },
        { name: "DM Sans", data: sans, weight: 400, style: "normal" },
        { name: "DM Sans", data: sansBold, weight: 600, style: "normal" },
      ],
      headers: { "Cache-Control": "public, max-age=86400, immutable" },
    },
  );
}
