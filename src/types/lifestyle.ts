import type { ActivityCategory, EmissionContextComparisons } from "@/types/emissions";

export type CommuteMode = "car" | "bus" | "train" | "bike_walk" | "remote";
export type FoodPattern = "plant_forward" | "mixed" | "meat_heavy";

export interface LifestyleInputs {
  commuteMode: CommuteMode;
  travelKmPerDay: number;
  travelDaysPerWeek: number;
  foodPattern: FoodPattern;
  monthlyPurchases: number;
  monthlyDeliveries: number;
  clothingItemsPerYear: number;
  homeSizeSqFt: number;
  gasHeatingMonths: number;
  airConditioningMonths: number;
  shortFlightsPerYear: number;
  mediumFlightsPerYear: number;
  longFlightsPerYear: number;
}

export interface LifestyleContribution {
  id: string;
  label: string;
  category: ActivityCategory;
  cadence: "daily" | "monthly" | "yearly";
  annualKgCo2e: number;
  explanation: string;
}

export interface LifestyleEstimate {
  totalAnnualKgCo2e: number;
  averageDailyKgCo2e: number;
  topContribution: LifestyleContribution | null;
  contributions: LifestyleContribution[];
  contextComparisons: EmissionContextComparisons;
  assumptions: string[];
}
