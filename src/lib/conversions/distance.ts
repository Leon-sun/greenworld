export function milesToKilometres(miles: number): number {
  return miles * 1.609344;
}

export function toKilometres(distance: number, unit: "km" | "mi"): number {
  return unit === "mi" ? milesToKilometres(distance) : distance;
}
