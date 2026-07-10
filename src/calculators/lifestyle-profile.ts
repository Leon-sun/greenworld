import type { CommuteMode, FoodPattern, LifestyleInputs } from "@/types/lifestyle";

export const lifestyleDefaults: LifestyleInputs = {
  commuteMode: "car",
  travelKmPerDay: 24,
  travelDaysPerWeek: 5,
  foodPattern: "mixed",
  monthlyPurchases: 4,
  monthlyDeliveries: 3,
  clothingItemsPerYear: 8,
  homeSizeSqFt: 1500,
  gasHeatingMonths: 4,
  airConditioningMonths: 3,
  shortFlightsPerYear: 1,
  mediumFlightsPerYear: 1,
  longFlightsPerYear: 0
};

export const commuteModeOptions: Record<
  CommuteMode,
  {
    label: string;
    kgCo2ePerKm: number;
    note: string;
  }
> = {
  car: {
    label: "Car",
    kgCo2ePerKm: 0.196,
    note: "Uses the current gasoline-car seed estimate for an average solo vehicle kilometre."
  },
  bus: {
    label: "Bus",
    kgCo2ePerKm: 0.089,
    note: "Uses the current city-bus passenger-kilometre placeholder factor."
  },
  train: {
    label: "Train",
    kgCo2ePerKm: 0.035,
    note: "Uses the current rail passenger-kilometre placeholder factor."
  },
  bike_walk: {
    label: "Bike/walk",
    kgCo2ePerKm: 0.005,
    note: "Near-zero direct emissions with a small lifecycle placeholder."
  },
  remote: {
    label: "No regular travel",
    kgCo2ePerKm: 0,
    note: "Counts no recurring travel distance for this daily estimate."
  }
};

export const foodPatternOptions: Record<
  FoodPattern,
  {
    label: string;
    kgCo2ePerDay: number;
    note: string;
  }
> = {
  plant_forward: {
    label: "Plant-forward",
    kgCo2ePerDay: 3,
    note: "A lower-emission mixed diet placeholder."
  },
  mixed: {
    label: "Mixed",
    kgCo2ePerDay: 5,
    note: "A broad everyday diet placeholder."
  },
  meat_heavy: {
    label: "Meat-heavy",
    kgCo2ePerDay: 8.5,
    note: "A higher-emission diet placeholder."
  }
};

export const purchaseAssumptions = {
  kgCo2ePerGeneralPurchase: 8,
  kgCo2ePerParcelDelivery: 1.5,
  kgCo2ePerClothingItem: 12
} as const;

export const homeEnergyAssumptions = {
  baseElectricityKgCo2ePerSqFtYear: 0.75,
  gasHeatingKgCo2ePerSqFtMonth: 0.38,
  airConditioningKgCo2ePerSqFtMonth: 0.08
} as const;

export const flightAssumptions = {
  shortRoundTripKgCo2e: 250,
  mediumRoundTripKgCo2e: 700,
  longRoundTripKgCo2e: 1800
} as const;

export const lifestyleAssumptionNotes = [
  "This guided profile uses placeholder factors for education and comparison.",
  "Daily activities are annualized from the rhythm you describe.",
  "Home energy estimates use home size and season length, not a utility bill.",
  "Flights are treated as round trips with broad short, medium, and long-distance estimates."
] as const;
