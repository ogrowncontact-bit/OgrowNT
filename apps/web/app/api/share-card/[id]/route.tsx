import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { prisma } from "@inner/db";
import { getAssessmentConfig } from "@/lib/assessments";
import type { Lang } from "@/lib/i18n/lang";
import { taglineFor } from "@/lib/taglines";
import { profileArt } from "@/components/Art";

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
  const tagline = taglineFor(session.sourceSlug, result.primaryProfileKey, lang);
  const host = url.host.replace(/^www\./, "");
  const quizUrl = `${host}/${session.sourceSlug}${lang === "en" ? "" : `?lang=${lang}`}`;
  const { serif, sans, sansBold } = await loadFonts();
  const c = COPY[lang];
  const art = profileArt(result.primaryProfileKey);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#fbefea",
          padding: "150px 110px 170px",
          fontFamily: "DM Sans",
          color: "#3b1f2b",
        }}
      >
        <div style={{ display: "flex", width: 860, height: 620, borderRadius: 60, overflow: "hidden", background: art.bg, alignItems: "center", justifyContent: "center" }}>
          <svg width="860" height="620" viewBox="0 28 200 144.2">
            {art.art}
          </svg>
        </div>
        <div style={{ marginTop: 70, fontSize: 40, fontWeight: 600, color: "#d1434f", letterSpacing: 4 }}>
          {config.name.toUpperCase()}
        </div>
        <div style={{ marginTop: 34, fontSize: 52, color: "#5e3c4a" }}>{c.mine}</div>
        <div style={{ marginTop: 14, fontFamily: "DM Serif Display", fontSize: 116, lineHeight: 1.08 }}>{name}</div>
        {tagline ? <div style={{ marginTop: 34, fontSize: 48, lineHeight: 1.35, color: "#5e3c4a" }}>{tagline}</div> : null}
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
