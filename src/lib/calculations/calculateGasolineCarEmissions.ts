import { gasolineAlternativeFactors } from "@/calculators/gasoline-car";
import { toKilometres } from "@/lib/conversions/distance";
import { toLitresPer100Km } from "@/lib/conversions/fuel";
import { formatEmissionValue } from "@/lib/format/formatEmission";
import { getEmissionFactorOrThrow } from "@/lib/calculations/factors";
import { calculateContextComparisons } from "@/lib/calculations/calculateContextComparisons";
import type {
  AlternativeComparison,
  GasolineCarEmissionResult,
  GasolineCarInputs
} from "@/types/emissions";

function assertFiniteNonNegative(value: number, label: string): void {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error(`${label} must be finite and non-negative.`);
  }
}

function assertPositive(value: number, label: string): void {
  if (!Number.isFinite(value) || value <= 0) {
    throw new Error(`${label} must be finite and greater than zero.`);
  }
}

export function calculateGasolineCarEmissions(
  inputs: GasolineCarInputs
): GasolineCarEmissionResult {
  assertFiniteNonNegative(inputs.distance, "Distance");
  assertPositive(inputs.efficiency, "Vehicle efficiency");

  if (!Number.isInteger(inputs.passengers) || inputs.passengers < 1) {
    throw new Error("Passenger count must be at least one.");
  }

  const fuelFactor = getEmissionFactorOrThrow(inputs.fuelFactorId);
  const distanceKm = toKilometres(inputs.distance, inputs.distanceUnit);
  const litresPer100Km = toLitresPer100Km(inputs.efficiency, inputs.efficiencyUnit);
  const litresConsumed = (distanceKm * litresPer100Km) / 100;
  const totalKgCo2e = litresConsumed * fuelFactor.factor;
  const perPassengerKgCo2e = totalKgCo2e / inputs.passengers;
  const perKmKgCo2e = distanceKm === 0 ? 0 : totalKgCo2e / distanceKm;
  const contextComparisons = calculateContextComparisons(totalKgCo2e);
  const display = formatEmissionValue(totalKgCo2e);

  return {
    totalKgCo2e,
    displayValue: display.displayValue,
    displayUnit: display.displayUnit,
    formula: "distance × litres per 100 km ÷ 100 × fuel emission factor",
    formulaValues: {
      distanceKm,
      litresPer100Km,
      litresConsumed,
      fuelFactorKgCo2ePerLitre: fuelFactor.factor,
      passengers: inputs.passengers
    },
    factorId: fuelFactor.id,
    assumptions: [
      "Fuel use is estimated from the distance and stated vehicle efficiency.",
      "Trip emissions are divided by passenger count only for the per-passenger figure.",
      "Driving conditions, cargo, maintenance, traffic, and fuel blend can change real-world results."
    ],
    uncertainty: fuelFactor.uncertainty,
    usedPlaceholderFactor: Boolean(fuelFactor.isPlaceholder),
    distanceKm,
    litresConsumed,
    litresPer100Km,
    perPassengerKgCo2e,
    perKmKgCo2e,
    contextComparisons
  };
}

export function calculateGasolineAlternatives(
  selectedTripKgCo2e: number,
  distanceKm: number,
  passengers: number
): AlternativeComparison[] {
  assertFiniteNonNegative(selectedTripKgCo2e, "Selected trip emissions");
  assertFiniteNonNegative(distanceKm, "Distance");
  assertPositive(passengers, "Passengers");

  return gasolineAlternativeFactors.map((alternative) => {
    const factor = getEmissionFactorOrThrow(alternative.factorId);
    const totalKgCo2e = distanceKm * passengers * factor.factor;
    const absoluteDifferenceKgCo2e = totalKgCo2e - selectedTripKgCo2e;
    const percentDifference =
      selectedTripKgCo2e === 0 ? null : (absoluteDifferenceKgCo2e / selectedTripKgCo2e) * 100;

    return {
      id: alternative.id,
      label: alternative.label,
      totalKgCo2e,
      absoluteDifferenceKgCo2e,
      percentDifference,
      assumptions: [...alternative.assumptions, factor.methodologyNote],
      factorId: factor.id,
      usedPlaceholderFactor: Boolean(factor.isPlaceholder)
    };
  });
}
