import { describe, expect, it } from "vitest";

import { products } from "@/data/ipt";
import {
  buildBrief,
  collabNoteText,
  compareGenomes,
  guessChoices,
  starterElementIds,
} from "@/lib/genome";

describe("periodic table rules", () => {
  it("splits two products into shared and distinct elements", () => {
    const result = compareGenomes(["IPT-001", "IPT-002", "IPT-003"], ["IPT-002", "IPT-004"]);
    expect(result).toEqual({
      common: ["IPT-002"],
      onlyFirst: ["IPT-001", "IPT-003"],
      onlySecond: ["IPT-004"],
    });
  });

  it("shows Instagram with the profile, image and video elements, as on the live site", () => {
    const instagram = products.find((p) => p.id === "instagram");
    expect(instagram?.elementIds).toEqual(
      expect.arrayContaining(["IPT-004", "IPT-018", "IPT-020", "IPT-023", "IPT-025"]),
    );
    expect(instagram?.elementIds).toHaveLength(14);
  });

  it("keeps products without a finished mapping empty", () => {
    const setad = products.find((p) => p.id === "setad");
    expect(setad?.usable).toBe(false);
    expect(setad?.elementIds).toEqual([]);
  });

  it("fills the education starter from the LMS, playlist and notification modules", () => {
    const ids = starterElementIds("template-education");
    expect(ids).toEqual(expect.arrayContaining(["IPT-024", "IPT-023", "IPT-069", "IPT-070"]));
    expect(starterElementIds("unknown")).toEqual([]);
  });

  it("exports the combination as a sorted local draft", () => {
    expect(buildBrief(["IPT-020", "IPT-004"], "2026.1-draft")).toEqual({
      type: "product-concept",
      ipt_version: "2026.1-draft",
      element_ids: ["IPT-004", "IPT-020"],
      status: "local-draft",
    });
  });

  it("always offers the right answer among at most five guesses", () => {
    const pool = products.filter((p) => p.usable);
    const choices = guessChoices(pool, "telegram");
    expect(choices).toHaveLength(5);
    expect(choices.some((c) => c.id === "telegram")).toBe(true);
  });
});

describe("collaboration note", () => {
  it("copies only the filled fields, starting with the chosen path", () => {
    expect(collabNoteText("consult", { name: "سارا", phone: "0912", message: "" })).toBe(
      "مسیر: consult\nنام: سارا\nتلفن: 0912",
    );
  });
});
