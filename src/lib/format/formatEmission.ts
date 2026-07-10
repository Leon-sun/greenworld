import { kilogramsCo2eToGramsCo2e, kilogramsCo2eToTonnesCo2e } from "@/lib/conversions/mass";

export function roundForDisplay(value: number): number {
  if (value === 0) {
    return 0;
  }

  if (Math.abs(value) < 10) {
    return Number(value.toFixed(2));
  }

  if (Math.abs(value) < 100) {
    return Number(value.toFixed(1));
  }

  return Number(value.toFixed(0));
}

export function formatEmissionValue(totalKgCo2e: number): {
  displayValue: number;
  displayUnit: "g CO₂e" | "kg CO₂e" | "t CO₂e";
} {
  if (!Number.isFinite(totalKgCo2e) || totalKgCo2e < 0) {
    throw new Error("Emission values must be finite and non-negative.");
  }

  if (totalKgCo2e > 0 && totalKgCo2e < 1) {
    return {
      displayValue: roundForDisplay(kilogramsCo2eToGramsCo2e(totalKgCo2e)),
      displayUnit: "g CO₂e"
    };
  }

  if (totalKgCo2e >= 1000) {
    return {
      displayValue: roundForDisplay(kilogramsCo2eToTonnesCo2e(totalKgCo2e)),
      displayUnit: "t CO₂e"
    };
  }

  return {
    displayValue: roundForDisplay(totalKgCo2e),
    displayUnit: "kg CO₂e"
  };
}

export function formatKg(totalKgCo2e: number): string {
  return `${roundForDisplay(totalKgCo2e).toLocaleString()} kg CO₂e`;
}
