import type {
  CanadianCity,
  HeatingSystem,
  HomeHeatingInputs,
  HomeType,
  ProvinceCode,
  UtilityUnit
} from "@/types/home-heating";

export const FACTOR_SOURCE_URL = "https://www.canada.ca/en/environment-climate-change/services/climate-change/pricing-pollution-how-it-will-work/output-based-pricing-system/federal-greenhouse-gas-offset-system/emission-factors-reference-values.html";
export const HEATING_LOAD_SOURCE_URL = "https://natural-resources.canada.ca/sites/www.nrcan.gc.ca/files/energy/pdf/energystar/Heating_With_Gas.pdf";
export const LIFECYCLE_SOURCE_URL = "https://www.canada.ca/en/environment-climate-change/services/managing-pollution/fuel-life-cycle-assessment-model/methodology.html";

export const provinces: Record<ProvinceCode, { name: string; electricityKgPerKwh: number; gasKgPerM3: number }> = {
  BC: { name: "British Columbia", electricityKgPerKwh: 0.018, gasKgPerM3: 1.976 },
  AB: { name: "Alberta", electricityKgPerKwh: 0.438, gasKgPerM3: 1.972 },
  SK: { name: "Saskatchewan", electricityKgPerKwh: 0.631, gasKgPerM3: 1.930 },
  MB: { name: "Manitoba", electricityKgPerKwh: 0.0025, gasKgPerM3: 1.925 },
  ON: { name: "Ontario", electricityKgPerKwh: 0.059, gasKgPerM3: 1.931 },
  QC: { name: "Quebec", electricityKgPerKwh: 0.0019, gasKgPerM3: 1.936 },
  NB: { name: "New Brunswick", electricityKgPerKwh: 0.234, gasKgPerM3: 1.929 },
  NS: { name: "Nova Scotia", electricityKgPerKwh: 0.581, gasKgPerM3: 1.929 },
  PE: { name: "Prince Edward Island", electricityKgPerKwh: 0.234, gasKgPerM3: 1.929 },
  NL: { name: "Newfoundland and Labrador", electricityKgPerKwh: 0.017, gasKgPerM3: 1.929 },
  YT: { name: "Yukon", electricityKgPerKwh: 0.074, gasKgPerM3: 1.976 },
  NT: { name: "Northwest Territories", electricityKgPerKwh: 0.420, gasKgPerM3: 1.976 },
  NU: { name: "Nunavut", electricityKgPerKwh: 0.800, gasKgPerM3: 1.976 }
};

export const cityProfiles: Record<CanadianCity, {
  name: string;
  province?: ProvinceCode;
  annualHeatKwhPerSqM: number;
  winterFraction: number;
  winterDays: number;
  heatPumpCop: number;
}> = {
  vancouver: { name: "Vancouver", province: "BC", annualHeatKwhPerSqM: 130, winterFraction: 0.86, winterDays: 151, heatPumpCop: 2.8 },
  victoria: { name: "Victoria", province: "BC", annualHeatKwhPerSqM: 120, winterFraction: 0.85, winterDays: 151, heatPumpCop: 2.9 },
  calgary: { name: "Calgary", province: "AB", annualHeatKwhPerSqM: 190, winterFraction: 0.91, winterDays: 182, heatPumpCop: 2.2 },
  edmonton: { name: "Edmonton", province: "AB", annualHeatKwhPerSqM: 210, winterFraction: 0.93, winterDays: 198, heatPumpCop: 2.0 },
  regina: { name: "Regina", province: "SK", annualHeatKwhPerSqM: 205, winterFraction: 0.93, winterDays: 198, heatPumpCop: 2.0 },
  saskatoon: { name: "Saskatoon", province: "SK", annualHeatKwhPerSqM: 205, winterFraction: 0.93, winterDays: 198, heatPumpCop: 2.0 },
  winnipeg: { name: "Winnipeg", province: "MB", annualHeatKwhPerSqM: 215, winterFraction: 0.94, winterDays: 212, heatPumpCop: 1.9 },
  toronto: { name: "Toronto", province: "ON", annualHeatKwhPerSqM: 155, winterFraction: 0.89, winterDays: 167, heatPumpCop: 2.5 },
  ottawa: { name: "Ottawa", province: "ON", annualHeatKwhPerSqM: 180, winterFraction: 0.92, winterDays: 182, heatPumpCop: 2.2 },
  montreal: { name: "Montreal", province: "QC", annualHeatKwhPerSqM: 185, winterFraction: 0.92, winterDays: 182, heatPumpCop: 2.2 },
  "quebec-city": { name: "Quebec City", province: "QC", annualHeatKwhPerSqM: 195, winterFraction: 0.93, winterDays: 198, heatPumpCop: 2.1 },
  halifax: { name: "Halifax", province: "NS", annualHeatKwhPerSqM: 170, winterFraction: 0.90, winterDays: 182, heatPumpCop: 2.4 },
  other: { name: "Other Canadian location", annualHeatKwhPerSqM: 185, winterFraction: 0.92, winterDays: 182, heatPumpCop: 2.2 }
};

export const homeTypes: Record<HomeType, { label: string; demandMultiplier: number }> = {
  apartment: { label: "Apartment", demandMultiplier: 0.42 },
  condo: { label: "Condo", demandMultiplier: 0.55 },
  townhouse: { label: "Townhouse", demandMultiplier: 0.72 },
  "semi-detached": { label: "Semi-detached house", demandMultiplier: 0.85 },
  detached: { label: "Detached house", demandMultiplier: 1 },
  mobile: { label: "Mobile home", demandMultiplier: 1.1 }
};

export const heatingSystems: Record<HeatingSystem, {
  label: string;
  efficiency: number;
  lifecycleUplift: number;
  utilityUnits: UtilityUnit[];
}> = {
  "natural-gas": { label: "Natural gas furnace", efficiency: 0.92, lifecycleUplift: 0.20, utilityUnits: ["m3", "gj", "kwh"] },
  "electric-resistance": { label: "Electric baseboard / furnace", efficiency: 1, lifecycleUplift: 0.15, utilityUnits: ["kwh"] },
  "heat-pump": { label: "Cold-climate heat pump", efficiency: 2.2, lifecycleUplift: 0.15, utilityUnits: ["kwh"] },
  "heating-oil": { label: "Heating oil furnace", efficiency: 0.85, lifecycleUplift: 0.18, utilityUnits: ["litres"] },
  propane: { label: "Propane furnace", efficiency: 0.90, lifecycleUplift: 0.18, utilityUnits: ["litres"] }
};

export const utilityUnitLabels: Record<UtilityUnit, string> = {
  m3: "m³",
  gj: "GJ",
  kwh: "kWh",
  litres: "litres"
};

export const homeHeatingDefaults: HomeHeatingInputs = {
  mode: "quick",
  province: "ON",
  city: "toronto",
  homeType: "detached",
  floorArea: 1800,
  areaUnit: "sqft",
  heatingSystem: "natural-gas",
  utilityConsumption: 1200,
  utilityUnit: "m3",
  billingMonths: 5,
  includeLifecycle: false
};
