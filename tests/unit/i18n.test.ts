import { describe, expect, it } from "vitest";
import { localePath, otherLanguage, resolve } from "@/lib/i18n";

describe("resolve", () => {
  it("picks one language at any depth and keeps shared values", () => {
    const raw = { a: { en: "One", fr: "Un" }, list: [{ en: "Two", fr: "Deux" }, "Same"], n: 1, none: null };
    expect(resolve(raw, "en")).toEqual({ a: "One", list: ["Two", "Same"], n: 1, none: null });
    expect(resolve(raw, "fr")).toEqual({ a: "Un", list: ["Deux", "Same"], n: 1, none: null });
  });

  it("leaves a missing language undefined, so that the validation finds it", () => {
    expect(resolve<unknown>({ a: { en: "One" } }, "fr")).toEqual({ a: undefined });
  });
});

describe("addresses", () => {
  it("keep English at the root and French below /fr/", () => {
    expect(localePath("en", "/about/")).toBe("/about/");
    expect(localePath("fr", "/")).toBe("/fr/");
  });

  it.each([
    ["/", "fr", "/fr/"],
    ["/fr/", "en", "/"],
    ["/projects/a/", "fr", "/fr/projects/a/"],
    ["/fr/projects/a/", "en", "/projects/a/"],
    ["/friends/", "fr", "/fr/friends/"],
  ])("%s leads to the same page in %s", (from, locale, path) => {
    expect(otherLanguage(from)).toEqual({ locale, path });
  });
});
