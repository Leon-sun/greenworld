import { describe, expect, it } from "vitest";
import { homeHeatingDefaults } from "@/calculators/canadian-home-heating";
import { calculateCanadianHomeHeating } from "@/lib/calculations/calculateCanadianHomeHeating";

describe("Canadian home winter-heating calculator", () => {
  it("creates a climate-adjusted quick estimate", () => {
    const result = calculateCanadianHomeHeating(homeHeatingDefaults);

    expect(result.mode).toBe("quick");
    expect(result.reportedKgCo2e).toBeGreaterThan(0);
    expect(result.monthlyKgCo2e).toBeGreaterThan(0);
    expect(result.dailyKgCo2e).toBeGreaterThan(0);
    expect(result.comparisons).toHaveLength(5);
  });

  it("uses actual natural-gas consumption in utility mode", () => {
    const result = calculateCanadianHomeHeating({
      ...homeHeatingDefaults,
      mode: "utility",
      province: "ON",
      utilityConsumption: 1200,
      utilityUnit: "m3"
    });

    expect(result.operationalKgCo2e).toBeCloseTo(1200 * 1.931);
    expect(result.energyAmount).toBe(1200);
    expect(result.energyUnit).toBe("m³");
  });

  it("uses provincial electricity consumption intensity", () => {
    const quebec = calculateCanadianHomeHeating({
      ...homeHeatingDefaults,
      mode: "utility",
      province: "QC",
      heatingSystem: "electric-resistance",
      utilityConsumption: 10000,
      utilityUnit: "kwh"
    });
    const novaScotia = calculateCanadianHomeHeating({
      ...homeHeatingDefaults,
      mode: "utility",
      province: "NS",
      heatingSystem: "electric-resistance",
      utilityConsumption: 10000,
      utilityUnit: "kwh"
    });

    expect(quebec.operationalKgCo2e).toBeCloseTo(19);
    expect(novaScotia.operationalKgCo2e).toBeCloseTo(5810);
  });

  it("converts square metres to square feet for intensity", () => {
    const result = calculateCanadianHomeHeating({
      ...homeHeatingDefaults,
      floorArea: 100,
      areaUnit: "sqm"
    });

    expect(result.floorAreaSqFt).toBeCloseTo(1076.39, 1);
    expect(result.perSquareFootKgCo2e).toBeCloseTo(result.reportedKgCo2e / result.floorAreaSqFt);
  });

  it("adds lifecycle emissions only when requested", () => {
    const operational = calculateCanadianHomeHeating(homeHeatingDefaults);
    const lifecycle = calculateCanadianHomeHeating({ ...homeHeatingDefaults, includeLifecycle: true });

    expect(operational.reportedKgCo2e).toBe(operational.operationalKgCo2e);
    expect(lifecycle.reportedKgCo2e).toBeGreaterThan(lifecycle.operationalKgCo2e);
  });
});
