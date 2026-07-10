import { z } from "zod";

export const gasolineCarInputSchema = z.object({
  distance: z.number().min(0, "Distance cannot be negative.").max(200000, "Use a smaller trip distance."),
  distanceUnit: z.enum(["km", "mi"]),
  efficiency: z
    .number()
    .gt(0, "Vehicle efficiency must be greater than zero.")
    .max(1000, "Use a smaller efficiency value."),
  efficiencyUnit: z.enum(["l_per_100km", "mpg_us"]),
  fuelFactorId: z.string().min(1, "Choose a fuel type."),
  passengers: z
    .number()
    .int("Passenger count must be a whole number.")
    .min(1, "Passenger count must be at least one.")
    .max(1000, "Use a smaller passenger count.")
});

export type GasolineCarValidationInput = z.infer<typeof gasolineCarInputSchema>;

export function validateGasolineCarInputs(input: GasolineCarValidationInput) {
  return gasolineCarInputSchema.safeParse(input);
}
