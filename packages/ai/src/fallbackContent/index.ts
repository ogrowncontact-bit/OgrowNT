import type { FallbackPack } from "./types";
import { levelOf } from "./types";
import { loveEn } from "./love.en";
import { lovePt } from "./love.pt";
import { loveEs } from "./love.es";

const PACKS: Record<string, Record<string, FallbackPack>> = {
  love: { en: loveEn, pt: lovePt, es: loveEs },
};

export function getFallbackPack(slug: string | undefined, language: string): FallbackPack | null {
  if (!slug) return null;
  const forSlug = PACKS[slug];
  if (!forSlug) return null;
  return forSlug[language] ?? forSlug.en ?? null;
}

export { levelOf };
export type { FallbackPack };
