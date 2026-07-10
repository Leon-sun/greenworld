import type { ActivityDefinition } from "@/types/emissions";

export const activityDefinitions: ActivityDefinition[] = [
  {
    slug: "gasoline-car",
    name: "Gasoline car",
    category: "Transportation",
    description: "Estimate fuel burned for a car trip and split emissions across passengers.",
    inputUnit: "Distance, efficiency, fuel type, passengers",
    typicalRange: "0.1-2.5 kg CO₂e per km for the whole vehicle",
    calculatorReady: true
  },
  {
    slug: "electric-vehicle",
    name: "Electric vehicle",
    category: "Transportation",
    description: "Estimate electricity use for an EV trip using a regional grid factor.",
    inputUnit: "Distance, kWh per 100 km, region, passengers",
    typicalRange: "Highly region dependent",
    calculatorReady: false
  },
  {
    slug: "public-transportation",
    name: "Public transportation",
    category: "Transportation",
    description: "Compare common bus, subway, and rail modes by passenger-kilometre.",
    inputUnit: "Mode and distance",
    typicalRange: "Varies by mode and ridership",
    calculatorReady: false
  },
  {
    slug: "flight",
    name: "Flight",
    category: "Flights",
    description: "Estimate flight emissions from origin, destination, cabin class, and trip type.",
    inputUnit: "Airports, cabin, trip type, passengers",
    typicalRange: "Depends on distance, cabin class, and non-CO₂ assumptions",
    calculatorReady: false
  },
  {
    slug: "home-electricity",
    name: "Home electricity",
    category: "Home energy",
    description: "Estimate emissions from electricity use over a day, month, or year.",
    inputUnit: "kWh, period, region",
    typicalRange: "Strongly region dependent",
    calculatorReady: false
  },
  {
    slug: "canadian-home-heating",
    name: "Canadian winter heating",
    category: "Home energy",
    description: "Estimate winter home-heating emissions by Canadian province, climate, home, and heating system.",
    inputUnit: "Location, home size, heating system, or actual utility use",
    typicalRange: "Strongly dependent on climate, home type, fuel, and provincial grid",
    calculatorReady: true
  },
  {
    slug: "food",
    name: "Food",
    category: "Food",
    description: "Estimate lifecycle emissions for common foods by weight or servings.",
    inputUnit: "Food type, quantity, unit",
    typicalRange: "Broad lifecycle range by food type",
    calculatorReady: false
  },
  {
    slug: "purchases",
    name: "Purchases",
    category: "Purchases",
    description: "Use broad lifecycle estimates for clothing, electronics, and deliveries.",
    inputUnit: "Product type, quantity, optional price",
    typicalRange: "High uncertainty",
    calculatorReady: false
  }
];

export const activityCategories = [
  "Transportation",
  "Flights",
  "Home energy",
  "Food",
  "Purchases"
] as const;

export function getActivityBySlug(slug: string) {
  return activityDefinitions.find((activity) => activity.slug === slug);
}
