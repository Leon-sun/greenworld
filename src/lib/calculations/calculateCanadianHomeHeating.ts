import {
  cityProfiles,
  heatingSystems,
  homeTypes,
  provinces,
  utilityUnitLabels
} from "@/calculators/canadian-home-heating";
import type {
  HeatingComparison,
  HeatingSystem,
  HomeHeatingInputs,
  HomeHeatingResult,
  UtilityUnit
} from "@/types/home-heating";

const SQM_PER_SQFT = 0.092903;
const KWH_PER_GJ = 277.777778;
const KWH_PER_M3_NATURAL_GAS = 10.55;
const KWH_PER_LITRE_OIL = 10.7;
const KWH_PER_LITRE_PROPANE = 7.08;
const OIL_KG_PER_LITRE = 2.753;
const PROPANE_KG_PER_LITRE = 1.515;

function safe(value: number): number {
  return Number.isFinite(value) ? Math.max(0, value) : 0;
}

function floorArea(inputs: HomeHeatingInputs) {
  const value = safe(inputs.floorArea);
  return inputs.areaUnit === "sqft"
    ? { sqFt: value, sqM: value * SQM_PER_SQFT }
    : { sqFt: value / SQM_PER_SQFT, sqM: value };
}

function heatPumpCop(inputs: HomeHeatingInputs): number {
  return inputs.city === "other" ? 2.2 : cityProfiles[inputs.city].heatPumpCop;
}

function efficiency(system: HeatingSystem, inputs: HomeHeatingInputs): number {
  return system === "heat-pump" ? heatPumpCop(inputs) : heatingSystems[system].efficiency;
}

function operationalEmissions(system: HeatingSystem, energyAmount: number, inputs: HomeHeatingInputs): number {
  const province = provinces[inputs.province];
  if (system === "natural-gas") return energyAmount * province.gasKgPerM3;
  if (system === "heating-oil") return energyAmount * OIL_KG_PER_LITRE;
  if (system === "propane") return energyAmount * PROPANE_KG_PER_LITRE;
  return energyAmount * province.electricityKgPerKwh;
}

function energyForUsefulHeat(system: HeatingSystem, usefulHeatKwh: number, inputs: HomeHeatingInputs) {
  const inputKwh = usefulHeatKwh / efficiency(system, inputs);
  if (system === "natural-gas") return { amount: inputKwh / KWH_PER_M3_NATURAL_GAS, unit: "m³" };
  if (system === "heating-oil") return { amount: inputKwh / KWH_PER_LITRE_OIL, unit: "litres" };
  if (system === "propane") return { amount: inputKwh / KWH_PER_LITRE_PROPANE, unit: "litres" };
  return { amount: inputKwh, unit: "kWh" };
}

function utilityToCanonical(system: HeatingSystem, amount: number, unit: UtilityUnit) {
  const safeAmount = safe(amount);
  if (system === "natural-gas") {
    if (unit === "gj") return { amount: safeAmount * KWH_PER_GJ / KWH_PER_M3_NATURAL_GAS, unit: "m³" };
    if (unit === "kwh") return { amount: safeAmount / KWH_PER_M3_NATURAL_GAS, unit: "m³" };
    return { amount: safeAmount, unit: "m³" };
  }
  if (system === "heating-oil" || system === "propane") return { amount: safeAmount, unit: "litres" };
  return { amount: safeAmount, unit: "kWh" };
}

function usefulHeatFromEnergy(system: HeatingSystem, amount: number, inputs: HomeHeatingInputs): number {
  const inputKwh = system === "natural-gas"
    ? amount * KWH_PER_M3_NATURAL_GAS
    : system === "heating-oil"
      ? amount * KWH_PER_LITRE_OIL
      : system === "propane"
        ? amount * KWH_PER_LITRE_PROPANE
        : amount;
  return inputKwh * efficiency(system, inputs);
}

function comparisons(usefulHeatKwh: number, currentKg: number, inputs: HomeHeatingInputs): HeatingComparison[] {
  return (Object.keys(heatingSystems) as HeatingSystem[]).map((system) => {
    const energy = energyForUsefulHeat(system, usefulHeatKwh, inputs);
    const kg = operationalEmissions(system, energy.amount, inputs);
    return {
      system,
      label: heatingSystems[system].label,
      kgCo2e: kg,
      differencePercent: currentKg === 0 ? 0 : ((kg - currentKg) / currentKg) * 100,
      energyAmount: energy.amount,
      energyUnit: energy.unit
    };
  });
}

export function calculateCanadianHomeHeating(inputs: HomeHeatingInputs): HomeHeatingResult {
  const area = floorArea(inputs);
  const profile = cityProfiles[inputs.city];
  const billingMonths = Math.max(0.25, safe(inputs.billingMonths));
  const winterDays = inputs.mode === "utility" ? billingMonths * 30.4375 : profile.winterDays;

  let energy: { amount: number; unit: string };
  let usefulHeatKwh: number;

  if (inputs.mode === "quick") {
    usefulHeatKwh = area.sqM * profile.annualHeatKwhPerSqM * profile.winterFraction * homeTypes[inputs.homeType].demandMultiplier;
    energy = energyForUsefulHeat(inputs.heatingSystem, usefulHeatKwh, inputs);
  } else {
    energy = utilityToCanonical(inputs.heatingSystem, inputs.utilityConsumption, inputs.utilityUnit);
    usefulHeatKwh = usefulHeatFromEnergy(inputs.heatingSystem, energy.amount, inputs);
  }

  const operationalKgCo2e = operationalEmissions(inputs.heatingSystem, energy.amount, inputs);
  const lifecycleAdditionalKgCo2e = operationalKgCo2e * heatingSystems[inputs.heatingSystem].lifecycleUplift;
  const reportedKgCo2e = operationalKgCo2e + (inputs.includeLifecycle ? lifecycleAdditionalKgCo2e : 0);
  const months = inputs.mode === "utility" ? billingMonths : winterDays / 30.4375;
  const factorDescription = inputs.heatingSystem === "natural-gas"
    ? `${provinces[inputs.province].gasKgPerM3} kg CO₂e per m³ natural gas in ${provinces[inputs.province].name}`
    : inputs.heatingSystem === "heating-oil"
      ? `${OIL_KG_PER_LITRE} kg CO₂e per litre of residential heating oil`
      : inputs.heatingSystem === "propane"
        ? `${PROPANE_KG_PER_LITRE} kg CO₂e per litre of residential propane`
        : `${provinces[inputs.province].electricityKgPerKwh} kg CO₂e per kWh consumed in ${provinces[inputs.province].name}`;

  return {
    mode: inputs.mode,
    operationalKgCo2e,
    lifecycleAdditionalKgCo2e,
    reportedKgCo2e,
    monthlyKgCo2e: months > 0 ? reportedKgCo2e / months : 0,
    dailyKgCo2e: winterDays > 0 ? reportedKgCo2e / winterDays : 0,
    perSquareFootKgCo2e: area.sqFt > 0 ? reportedKgCo2e / area.sqFt : 0,
    floorAreaSqFt: area.sqFt,
    floorAreaSqM: area.sqM,
    winterDays,
    usefulHeatKwh,
    energyAmount: energy.amount,
    energyUnit: energy.unit || utilityUnitLabels[inputs.utilityUnit],
    factorDescription,
    factorYear: 2026,
    comparisons: comparisons(usefulHeatKwh, operationalKgCo2e, inputs),
    assumptions: [
      inputs.mode === "quick"
        ? "Quick Estimate uses a city heating-demand profile and a home-type multiplier; actual homes can vary substantially."
        : "Utility Bill mode assumes the entered consumption is attributable to space heating for the selected period.",
      "Equipment efficiencies are representative seasonal values, not manufacturer ratings for a specific unit.",
      "Electricity factors are provincial consumption intensities; a local utility mix can differ.",
      inputs.includeLifecycle
        ? "The lifecycle addition is an illustrative upstream uplift and has higher uncertainty than the operational result."
        : "Lifecycle emissions are excluded."
    ]
  };
}
