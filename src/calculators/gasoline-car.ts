import type { GasolineCarInputs } from "@/types/emissions";

export const gasolineCarDefaults: GasolineCarInputs = {
  distance: 20,
  distanceUnit: "km",
  efficiency: 8.5,
  efficiencyUnit: "l_per_100km",
  fuelFactorId: "fuel-gasoline-placeholder",
  passengers: 1
};

export const gasolineFuelOptions = [
  {
    label: "Gasoline",
    value: "fuel-gasoline-placeholder"
  },
  {
    label: "Diesel",
    value: "fuel-diesel-placeholder"
  }
] as const;

export const distanceUnitOptions = [
  {
    label: "kilometres",
    shortLabel: "km",
    value: "km"
  },
  {
    label: "miles",
    shortLabel: "mi",
    value: "mi"
  }
] as const;

export const efficiencyUnitOptions = [
  {
    label: "litres per 100 kilometres",
    shortLabel: "L/100 km",
    value: "l_per_100km"
  },
  {
    label: "US miles per gallon",
    shortLabel: "mpg",
    value: "mpg_us"
  }
] as const;

export const gasolineAlternativeFactors = [
  {
    id: "city-bus",
    label: "City bus",
    factorId: "passenger-km-city-bus-placeholder",
    assumptions: ["Uses the same trip distance and passenger count."]
  },
  {
    id: "intercity-rail",
    label: "Train",
    factorId: "passenger-km-intercity-rail-placeholder",
    assumptions: ["Uses a passenger-kilometre rail seed factor."]
  },
  {
    id: "bicycle",
    label: "Bicycle",
    factorId: "passenger-km-bicycle-placeholder",
    assumptions: ["Near-zero direct emissions; this placeholder represents estimated lifecycle emissions."]
  },
  {
    id: "walking",
    label: "Walking",
    factorId: "passenger-km-walking-placeholder",
    assumptions: ["Near-zero direct emissions; this placeholder represents estimated lifecycle emissions."]
  }
] as const;
