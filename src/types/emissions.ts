export type ActivityCategory =
  | "Transportation"
  | "Flights"
  | "Home energy"
  | "Food"
  | "Purchases";

export type EmissionUncertainty = "low" | "medium" | "high";

export type LifecycleBoundary =
  | "direct"
  | "well_to_wheel"
  | "full_lifecycle"
  | "estimated_lifecycle";

export type DenominatorUnit =
  | "km"
  | "passenger_km"
  | "kwh"
  | "litre"
  | "kg_food"
  | "item";

export interface EmissionFactor {
  id: string;
  activitySlug: string;
  category: ActivityCategory;
  label: string;
  factor: number;
  numeratorUnit: "kg_co2e";
  denominatorUnit: DenominatorUnit;
  region?: string;
  year: number;
  sourceName: string;
  sourceUrl?: string;
  methodologyNote: string;
  uncertainty: EmissionUncertainty;
  lifecycleBoundary: LifecycleBoundary;
  isPlaceholder?: boolean;
}

export interface EmissionResult {
  totalKgCo2e: number;
  displayValue: number;
  displayUnit: "g CO₂e" | "kg CO₂e" | "t CO₂e";
  formula: string;
  formulaValues: Record<string, number | string>;
  factorId: string;
  assumptions: string[];
  uncertainty: EmissionUncertainty;
  usedPlaceholderFactor: boolean;
}

export interface GasolineCarInputs {
  distance: number;
  distanceUnit: "km" | "mi";
  efficiency: number;
  efficiencyUnit: "l_per_100km" | "mpg_us";
  fuelFactorId: string;
  passengers: number;
}

export interface GasolineCarEmissionResult extends EmissionResult {
  distanceKm: number;
  litresConsumed: number;
  litresPer100Km: number;
  perPassengerKgCo2e: number;
  perKmKgCo2e: number;
  contextComparisons: EmissionContextComparisons;
}

export interface EmissionContextComparisons {
  treeYears: number;
  singleTreeDays: number;
  treeKgCo2ePerYear: number;
  carbonCaptureCostUsd: number;
  carbonCaptureUsdPerTonne: number;
  assumptions: string[];
}

export interface AlternativeComparison {
  id: string;
  label: string;
  totalKgCo2e: number;
  absoluteDifferenceKgCo2e: number;
  percentDifference: number | null;
  assumptions: string[];
  factorId: string;
  usedPlaceholderFactor: boolean;
}

export interface ActivityDefinition {
  slug: string;
  name: string;
  category: ActivityCategory;
  description: string;
  inputUnit: string;
  typicalRange: string;
  calculatorReady: boolean;
}

export interface SavedActivity {
  id: string;
  activitySlug: string;
  activityName: string;
  category: ActivityCategory;
  inputs: Record<string, string | number | boolean>;
  totalKgCo2e: number;
  createdAt: string;
  factorId: string;
}
