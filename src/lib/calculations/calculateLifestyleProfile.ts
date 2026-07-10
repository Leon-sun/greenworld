import {
  commuteModeOptions,
  flightAssumptions,
  foodPatternOptions,
  homeEnergyAssumptions,
  lifestyleAssumptionNotes,
  purchaseAssumptions
} from "@/calculators/lifestyle-profile";
import { calculateContextComparisons } from "@/lib/calculations/calculateContextComparisons";
import type { LifestyleContribution, LifestyleEstimate, LifestyleInputs } from "@/types/lifestyle";

function cleanNumber(value: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }

  return Math.max(0, value);
}

export function calculateLifestyleProfile(inputs: LifestyleInputs): LifestyleEstimate {
  const travelKmPerDay = cleanNumber(inputs.travelKmPerDay);
  const travelDaysPerWeek = Math.min(cleanNumber(inputs.travelDaysPerWeek), 7);
  const monthlyPurchases = cleanNumber(inputs.monthlyPurchases);
  const monthlyDeliveries = cleanNumber(inputs.monthlyDeliveries);
  const clothingItemsPerYear = cleanNumber(inputs.clothingItemsPerYear);
  const homeSizeSqFt = cleanNumber(inputs.homeSizeSqFt);
  const gasHeatingMonths = Math.min(cleanNumber(inputs.gasHeatingMonths), 12);
  const airConditioningMonths = Math.min(cleanNumber(inputs.airConditioningMonths), 12);
  const shortFlightsPerYear = cleanNumber(inputs.shortFlightsPerYear);
  const mediumFlightsPerYear = cleanNumber(inputs.mediumFlightsPerYear);
  const longFlightsPerYear = cleanNumber(inputs.longFlightsPerYear);

  const commuteMode = commuteModeOptions[inputs.commuteMode] ?? commuteModeOptions.car;
  const foodPattern = foodPatternOptions[inputs.foodPattern] ?? foodPatternOptions.mixed;

  const travelAnnualKgCo2e =
    travelKmPerDay * travelDaysPerWeek * 52 * commuteMode.kgCo2ePerKm;
  const foodAnnualKgCo2e = foodPattern.kgCo2ePerDay * 365;
  const purchaseAnnualKgCo2e =
    monthlyPurchases * 12 * purchaseAssumptions.kgCo2ePerGeneralPurchase +
    monthlyDeliveries * 12 * purchaseAssumptions.kgCo2ePerParcelDelivery +
    clothingItemsPerYear * purchaseAssumptions.kgCo2ePerClothingItem;
  const homeAnnualKgCo2e =
    homeSizeSqFt * homeEnergyAssumptions.baseElectricityKgCo2ePerSqFtYear +
    homeSizeSqFt * gasHeatingMonths * homeEnergyAssumptions.gasHeatingKgCo2ePerSqFtMonth +
    homeSizeSqFt *
      airConditioningMonths *
      homeEnergyAssumptions.airConditioningKgCo2ePerSqFtMonth;
  const flightAnnualKgCo2e =
    shortFlightsPerYear * flightAssumptions.shortRoundTripKgCo2e +
    mediumFlightsPerYear * flightAssumptions.mediumRoundTripKgCo2e +
    longFlightsPerYear * flightAssumptions.longRoundTripKgCo2e;

  const contributions: LifestyleContribution[] = [
    {
      id: "daily-travel",
      label: "Daily travel",
      category: "Transportation",
      cadence: "daily",
      annualKgCo2e: travelAnnualKgCo2e,
      explanation: `${commuteMode.label}: ${commuteMode.note}`
    },
    {
      id: "daily-food",
      label: "Food pattern",
      category: "Food",
      cadence: "daily",
      annualKgCo2e: foodAnnualKgCo2e,
      explanation: `${foodPattern.label}: ${foodPattern.note}`
    },
    {
      id: "monthly-purchases",
      label: "Purchases and deliveries",
      category: "Purchases",
      cadence: "monthly",
      annualKgCo2e: purchaseAnnualKgCo2e,
      explanation: "Counts general purchases, parcel deliveries, and clothing as broad lifecycle placeholders."
    },
    {
      id: "yearly-home-energy",
      label: "Home energy",
      category: "Home energy",
      cadence: "yearly",
      annualKgCo2e: homeAnnualKgCo2e,
      explanation: "Uses home size, gas-heating months, and air-conditioning months as an easy starting estimate."
    },
    {
      id: "yearly-flights",
      label: "Flights",
      category: "Flights",
      cadence: "yearly",
      annualKgCo2e: flightAnnualKgCo2e,
      explanation: "Counts short, medium, and long round trips with broad flight placeholders."
    }
  ];

  const totalAnnualKgCo2e = contributions.reduce(
    (sum, contribution) => sum + contribution.annualKgCo2e,
    0
  );
  const topContribution =
    contributions.length === 0
      ? null
      : [...contributions].sort((a, b) => b.annualKgCo2e - a.annualKgCo2e)[0];

  return {
    totalAnnualKgCo2e,
    averageDailyKgCo2e: totalAnnualKgCo2e / 365,
    topContribution,
    contributions,
    contextComparisons: calculateContextComparisons(totalAnnualKgCo2e),
    assumptions: [...lifestyleAssumptionNotes]
  };
}
