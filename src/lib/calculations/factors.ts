import rawFactors from "@/data/emission-factors.json";
import type { EmissionFactor } from "@/types/emissions";

export const emissionFactors = rawFactors as EmissionFactor[];

export function getEmissionFactor(factorId: string): EmissionFactor | undefined {
  return emissionFactors.find((factor) => factor.id === factorId);
}

export function getEmissionFactorOrThrow(factorId: string): EmissionFactor {
  const factor = getEmissionFactor(factorId);

  if (!factor) {
    throw new Error(`Missing emission factor: ${factorId}`);
  }

  return factor;
}

export function getFactorsForActivity(activitySlug: string): EmissionFactor[] {
  return emissionFactors.filter((factor) => factor.activitySlug === activitySlug);
}
