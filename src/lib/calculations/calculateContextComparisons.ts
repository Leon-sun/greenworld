import { impactComparisonAssumptions } from "@/calculators/impact-comparisons";
import type { EmissionContextComparisons } from "@/types/emissions";

export function calculateContextComparisons(totalKgCo2e: number): EmissionContextComparisons {
  if (!Number.isFinite(totalKgCo2e) || totalKgCo2e < 0) {
    throw new Error("Emission value must be finite and non-negative.");
  }

  const treeYears = totalKgCo2e / impactComparisonAssumptions.treeKgCo2ePerYear;
  const carbonCaptureCostUsd =
    (totalKgCo2e / 1000) * impactComparisonAssumptions.carbonCaptureUsdPerTonne;

  return {
    treeYears,
    singleTreeDays: treeYears * 365,
    treeKgCo2ePerYear: impactComparisonAssumptions.treeKgCo2ePerYear,
    carbonCaptureCostUsd,
    carbonCaptureUsdPerTonne: impactComparisonAssumptions.carbonCaptureUsdPerTonne,
    assumptions: [...impactComparisonAssumptions.notes]
  };
}
