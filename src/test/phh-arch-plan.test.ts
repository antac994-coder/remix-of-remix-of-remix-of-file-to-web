import { describe, expect, it } from "vitest";

import { droppedPieces, parsePlanKey, planKey, sanitizePlan } from "@/lib/phh-arch-plan";

describe("sanitizePlan", () => {
  it("keeps a valid plan as it is", () => {
    const plan = {
      gridSize: 16,
      ground: { "0,0": "n1", "15,15": "n2" },
      zones: { "3,4": "tien_vien" },
      items: [{ assetId: "t6", x: 2, y: 3, flipped: true, floor: 2 }],
    };
    expect(sanitizePlan(plan)).toEqual(plan);
  });

  it("falls back to the 20×20 grid for a size the builder does not offer", () => {
    expect(sanitizePlan({ gridSize: 99, items: [] }).gridSize).toBe(20);
    expect(sanitizePlan(null).gridSize).toBe(20);
  });

  it("drops items and cells outside the grid", () => {
    const plan = sanitizePlan({
      gridSize: 12,
      ground: { "11,11": "n1", "12,0": "n1", "-1,2": "n1", bad: "n1" },
      items: [
        { assetId: "t6", x: 11, y: 0 },
        { assetId: "t6", x: 12, y: 0 },
        { assetId: "t6", x: 1.5, y: 0 },
      ],
    });
    expect(plan.ground).toEqual({ "11,11": "n1" });
    expect(plan.items).toEqual([{ assetId: "t6", x: 11, y: 0, flipped: false, floor: 1 }]);
  });

  it("never stores sprites a player uploaded for the session", () => {
    const plan = sanitizePlan({
      gridSize: 20,
      ground: { "1,1": "custom_123" },
      items: [
        { assetId: "custom_123", x: 1, y: 1 },
        { assetId: "c2", x: 1, y: 1 },
      ],
    });
    expect(plan.ground).toEqual({});
    expect(plan.items.map((item) => item.assetId)).toEqual(["c2"]);
  });

  it("caps a plan at 2000 items", () => {
    const items = Array.from({ length: 2500 }, () => ({ assetId: "c2", x: 0, y: 0 }));
    expect(sanitizePlan({ gridSize: 20, items }).items).toHaveLength(2000);
  });
});

describe("plan keys", () => {
  it("reads personal and clan keys and rejects anything else", () => {
    expect(parsePlanKey("personal")).toEqual({ scope: "personal" });
    expect(parsePlanKey("clan:c_01")).toEqual({ scope: "clan", clanId: "c_01" });
    expect(parsePlanKey("clan:")).toBeNull();
    expect(parsePlanKey("admin")).toBeNull();
    expect(planKey({ scope: "clan", clanId: "c_01" })).toBe("clan:c_01");
  });
});

describe("droppedPieces", () => {
  it("counts the pieces outside the plot that a save leaves out", () => {
    const shown = {
      gridSize: 12,
      ground: { "3,3": "n1", "15,2": "n1" },
      zones: { "12,10": "tien_vien" },
      items: [
        { assetId: "t6", x: 2, y: 3, flipped: false, floor: 1 },
        { assetId: "t6", x: 14, y: 3, flipped: false, floor: 1 },
      ],
    };
    expect(droppedPieces(shown, sanitizePlan(shown))).toBe(3);
  });

  it("is zero when everything on the plot is stored", () => {
    const shown = { gridSize: 20, ground: { "8,15": "n1" }, zones: { "12,10": "tien_vien" }, items: [] };
    expect(droppedPieces(shown, sanitizePlan(shown))).toBe(0);
  });
});
