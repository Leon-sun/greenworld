import { describe, expect, it } from "vitest";
import { lifestyleDefaults } from "@/calculators/lifestyle-profile";
import { calculateLifestyleProfile } from "@/lib/calculations/calculateLifestyleProfile";

describe("lifestyle profile calculations", () => {
  it("combines daily and yearly activities into one annual estimate", () => {
    const estimate = calculateLifestyleProfile(lifestyleDefaults);

    expect(estimate.contributions).toHaveLength(5);
    expect(estimate.totalAnnualKgCo2e).toBeGreaterThan(0);
    expect(estimate.averageDailyKgCo2e).toBeCloseTo(estimate.totalAnnualKgCo2e / 365);
    expect(estimate.topContribution?.label).toBe("Home energy");
    expect(estimate.contextComparisons.treeYears).toBeGreaterThan(0);
  });

  it("does not allow negative user values to create negative emissions", () => {
    const estimate = calculateLifestyleProfile({
      ...lifestyleDefaults,
      travelKmPerDay: -10,
      monthlyPurchases: -3,
      homeSizeSqFt: -1000,
      shortFlightsPerYear: -2
    });

    expect(estimate.contributions.every((item) => item.annualKgCo2e >= 0)).toBe(true);
  });
});
