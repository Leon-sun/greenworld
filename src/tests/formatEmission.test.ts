import { describe, expect, it } from "vitest";
import { formatEmissionValue, formatKg } from "@/lib/format/formatEmission";

describe("emission display formatting", () => {
  it("uses grams for values below one kilogram", () => {
    expect(formatEmissionValue(0.45)).toEqual({
      displayValue: 450,
      displayUnit: "g CO₂e"
    });
  });

  it("uses kilograms for common activity values", () => {
    expect(formatEmissionValue(42.56)).toEqual({
      displayValue: 42.6,
      displayUnit: "kg CO₂e"
    });
  });

  it("uses tonnes for large values", () => {
    expect(formatEmissionValue(2500)).toEqual({
      displayValue: 2.5,
      displayUnit: "t CO₂e"
    });
  });

  it("formats kilogram strings", () => {
    expect(formatKg(18.48)).toBe("18.5 kg CO₂e");
  });
});
