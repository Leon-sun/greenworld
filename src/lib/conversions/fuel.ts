const LITRES_PER_US_GALLON = 3.785411784;
const KILOMETRES_PER_MILE = 1.609344;

export function gallonsToLitres(gallons: number): number {
  return gallons * LITRES_PER_US_GALLON;
}

export function usMpgToLitresPer100Km(mpg: number): number {
  if (mpg <= 0) {
    throw new Error("Fuel efficiency in mpg must be greater than zero.");
  }

  return (100 * LITRES_PER_US_GALLON) / (mpg * KILOMETRES_PER_MILE);
}

export function toLitresPer100Km(
  efficiency: number,
  unit: "l_per_100km" | "mpg_us"
): number {
  return unit === "mpg_us" ? usMpgToLitresPer100Km(efficiency) : efficiency;
}
