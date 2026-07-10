const KWH_PER_THERM = 29.307107;
const KWH_PER_CUBIC_METRE_NATURAL_GAS = 10.55;

export function thermsToKwh(therms: number): number {
  return therms * KWH_PER_THERM;
}

export function cubicMetresNaturalGasToKwh(cubicMetres: number): number {
  return cubicMetres * KWH_PER_CUBIC_METRE_NATURAL_GAS;
}
