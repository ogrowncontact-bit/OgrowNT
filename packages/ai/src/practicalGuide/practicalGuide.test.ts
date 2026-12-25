import { describe, expect, it } from "vitest";
import { buildPracticalGuide } from "./index";
import { guideEs } from "./es";

describe("buildPracticalGuide", () => {
  it("picks the most marked dimensions, strongest first", () => {
    const items = buildPracticalGuide({ assessmentSlug: "intimacy", language: "es", dimensionScores: { trust: 20, connection: 52, boundaries: 70 } });
    expect(items.map((i) => i.dimensionKey)).toEqual(["trust", "boundaries"]);
    expect(items[0].title).toBe(guideEs.trust.low.title);
  });
  it("reads love's conflict score as avoiding conflict", () => {
    const [item] = buildPracticalGuide({ assessmentSlug: "love", language: "es", dimensionScores: { conflict: 80 } });
    expect(item.title).toBe(guideEs.conflict.low.title);
    const [other] = buildPracticalGuide({ assessmentSlug: "relationship", language: "es", dimensionScores: { conflict: 80 } });
    expect(other.title).toBe(guideEs.conflict.high.title);
  });
  it("returns nothing for a language without a guide", () => {
    expect(buildPracticalGuide({ assessmentSlug: "love", language: "en", dimensionScores: { trust: 90 } })).toEqual([]);
  });
});

describe("Spanish report areas", () => {
  it("has text for every section it claims to cover", async () => {
    const { areasEs, SECTION_AREA } = await import("./areas.es");
    const { getFallbackPack } = await import("../fallbackContent");
    const love = getFallbackPack("love", "es")!;
    for (const areas of Object.values(SECTION_AREA)) for (const area of Object.values(areas)) expect(love.dims[area] ?? areasEs[area], area).toBeTruthy();
  });
});
