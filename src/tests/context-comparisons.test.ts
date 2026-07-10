import { describe, expect, it } from "vitest";
import { calculateContextComparisons } from "@/lib/calculations/calculateContextComparisons";

describe("context comparison calculations", () => {
  it("estimates tree-years and carbon capture cost", () => {
    const result = calculateContextComparisons(22);

    expect(result.treeYears).toBe(1);
    expect(result.singleTreeDays).toBe(365);
    expect(result.carbonCaptureCostUsd).toBeCloseTo(3.3);
  });

  it("rejects invalid emission values", () => {
    expect(() => calculateContextComparisons(-1)).toThrow("finite and non-negative");
    expect(() => calculateContextComparisons(Number.NaN)).toThrow("finite and non-negative");
  });
});
