export type HeatingCalculatorMode = "quick" | "utility";

export type ProvinceCode =
  | "BC" | "AB" | "SK" | "MB" | "ON" | "QC" | "NB"
  | "NS" | "PE" | "NL" | "YT" | "NT" | "NU";

export type CanadianCity =
  | "vancouver" | "victoria" | "calgary" | "edmonton" | "regina"
  | "saskatoon" | "winnipeg" | "toronto" | "ottawa" | "montreal"
  | "quebec-city" | "halifax" | "other";

export type HomeType =
  | "apartment" | "condo" | "townhouse" | "semi-detached" | "detached" | "mobile";

export type HeatingSystem =
  | "natural-gas" | "electric-resistance" | "heat-pump" | "heating-oil" | "propane";

export type AreaUnit = "sqft" | "sqm";
export type UtilityUnit = "m3" | "gj" | "kwh" | "litres";

export interface HomeHeatingInputs {
  mode: HeatingCalculatorMode;
  province: ProvinceCode;
  city: CanadianCity;
  homeType: HomeType;
  floorArea: number;
  areaUnit: AreaUnit;
  heatingSystem: HeatingSystem;
  utilityConsumption: number;
  utilityUnit: UtilityUnit;
  billingMonths: number;
  includeLifecycle: boolean;
}

export interface HeatingComparison {
  system: HeatingSystem;
  label: string;
  kgCo2e: number;
  differencePercent: number;
  energyAmount: number;
  energyUnit: string;
}

export interface HomeHeatingResult {
  mode: HeatingCalculatorMode;
  operationalKgCo2e: number;
  lifecycleAdditionalKgCo2e: number;
  reportedKgCo2e: number;
  monthlyKgCo2e: number;
  dailyKgCo2e: number;
  perSquareFootKgCo2e: number;
  floorAreaSqFt: number;
  floorAreaSqM: number;
  winterDays: number;
  usefulHeatKwh: number;
  energyAmount: number;
  energyUnit: string;
  factorDescription: string;
  factorYear: number;
  comparisons: HeatingComparison[];
  assumptions: string[];
}
