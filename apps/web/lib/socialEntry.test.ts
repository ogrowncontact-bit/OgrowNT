import { describe, expect, it } from "vitest";
import { directStartHref, isSocialEntry } from "./socialEntry";

describe("isSocialEntry", () => {
  it.each(["https://www.pinterest.com/", "https://br.pinterest.com/pin/1", "https://www.pinterest.es/", "https://www.pinterest.co.uk/", "https://l.instagram.com/?u=x", "https://pin.it/a"])(
    "accepts %s",
    (referer) => expect(isSocialEntry(referer, {})).toBe(true)
  );
  it.each([null, "", "garbage", "https://google.com/", "https://ogrownt.vercel.app/love", "https://notinstagram.com/", "https://pinterest.evil.com/"])(
    "rejects %s",
    (referer) => expect(isSocialEntry(referer, {})).toBe(false)
  );
  it("accepts utm_source without a referer (in-app browsers drop it)", () => {
    expect(isSocialEntry(null, { utm_source: "Instagram" })).toBe(true);
  });
});

it("keeps lang and utm on the direct link", () => {
  expect(directStartHref("love", { lang: "es", utm_source: "pinterest", x: ["1", "2"] })).toBe("/love/start?lang=es&utm_source=pinterest");
  expect(directStartHref("love", {})).toBe("/love/start");
});
