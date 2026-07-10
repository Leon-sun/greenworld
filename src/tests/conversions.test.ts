import { describe, expect, it } from "vitest";
import { milesToKilometres } from "@/lib/conversions/distance";
import { gallonsToLitres, usMpgToLitresPer100Km } from "@/lib/conversions/fuel";
import { cubicMetresNaturalGasToKwh, thermsToKwh } from "@/lib/conversions/energy";
import {
  gramsToKilograms,
  kilogramsCo2eToGramsCo2e,
  kilogramsCo2eToTonnesCo2e,
  kilogramsToTonnes
} from "@/lib/conversions/mass";

describe("unit conversions", () => {
  it("converts miles to kilometres", () => {
    expect(milesToKilometres(10)).toBeCloseTo(16.09344);
  });

  it("converts gallons to litres", () => {
    expect(gallonsToLitres(3)).toBeCloseTo(11.356235352);
  });

  it("converts US mpg to litres per 100 km", () => {
    expect(usMpgToLitresPer100Km(25)).toBeCloseTo(9.41, 2);
  });

  it("rejects zero mpg", () => {
    expect(() => usMpgToLitresPer100Km(0)).toThrow();
  });

  it("converts natural gas energy units", () => {
    expect(thermsToKwh(2)).toBeCloseTo(58.614214);
    expect(cubicMetresNaturalGasToKwh(3)).toBeCloseTo(31.65);
  });

  it("converts mass and display units", () => {
    expect(gramsToKilograms(500)).toBe(0.5);
    expect(kilogramsToTonnes(1500)).toBe(1.5);
    expect(kilogramsCo2eToGramsCo2e(0.75)).toBe(750);
    expect(kilogramsCo2eToTonnesCo2e(2500)).toBe(2.5);
  });
});
