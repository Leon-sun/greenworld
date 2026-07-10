import { describe, expect, it } from "vitest";
import {
  calculateGasolineAlternatives,
  calculateGasolineCarEmissions
} from "@/lib/calculations/calculateGasolineCarEmissions";

describe("gasoline car calculations", () => {
  it("calculates total, per-passenger, and per-kilometre emissions", () => {
    const result = calculateGasolineCarEmissions({
      distance: 100,
      distanceUnit: "km",
      efficiency: 8,
      efficiencyUnit: "l_per_100km",
      fuelFactorId: "fuel-gasoline-placeholder",
      passengers: 2
    });

    expect(result.litresConsumed).toBeCloseTo(8);
    expect(result.totalKgCo2e).toBeCloseTo(18.48);
    expect(result.perPassengerKgCo2e).toBeCloseTo(9.24);
    expect(result.perKmKgCo2e).toBeCloseTo(0.1848);
    expect(result.contextComparisons.treeYears).toBeCloseTo(0.84);
    expect(result.contextComparisons.singleTreeDays).toBeCloseTo(306.6);
    expect(result.contextComparisons.carbonCaptureCostUsd).toBeCloseTo(2.77);
  });

  it("handles miles and mpg inputs", () => {
    const result = calculateGasolineCarEmissions({
      distance: 62.1371,
      distanceUnit: "mi",
      efficiency: 25,
      efficiencyUnit: "mpg_us",
      fuelFactorId: "fuel-gasoline-placeholder",
      passengers: 1
    });

    expect(result.distanceKm).toBeCloseTo(100, 2);
    expect(result.litresPer100Km).toBeCloseTo(9.41, 2);
    expect(result.totalKgCo2e).toBeGreaterThan(21);
  });

  it("returns zero emissions for a zero-distance trip", () => {
    const result = calculateGasolineCarEmissions({
      distance: 0,
      distanceUnit: "km",
      efficiency: 8,
      efficiencyUnit: "l_per_100km",
      fuelFactorId: "fuel-gasoline-placeholder",
      passengers: 1
    });

    expect(result.totalKgCo2e).toBe(0);
    expect(result.perKmKgCo2e).toBe(0);
  });

  it("rejects missing factors and invalid passengers", () => {
    expect(() =>
      calculateGasolineCarEmissions({
        distance: 10,
        distanceUnit: "km",
        efficiency: 8,
        efficiencyUnit: "l_per_100km",
        fuelFactorId: "missing-factor",
        passengers: 1
      })
    ).toThrow("Missing emission factor");

    expect(() =>
      calculateGasolineCarEmissions({
        distance: 10,
        distanceUnit: "km",
        efficiency: 8,
        efficiencyUnit: "l_per_100km",
        fuelFactorId: "fuel-gasoline-placeholder",
        passengers: 0
      })
    ).toThrow("Passenger count");
  });

  it("builds comparison estimates without zero lifecycle emissions", () => {
    const alternatives = calculateGasolineAlternatives(20, 100, 1);
    expect(alternatives).toHaveLength(4);
    expect(alternatives.every((alternative) => alternative.totalKgCo2e > 0)).toBe(true);
  });
});
