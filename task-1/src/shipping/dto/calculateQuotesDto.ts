import { z } from "zod";
import { DELIVERY_RATIOS, MAX_WEIGHT, MIN_WEIGHT } from "../constants/index.js";

export const calculateQuotesSchema = z.object({
  country: z
    .string({ error: "Country must be a two-letter code" })
    .regex(/^[A-Za-z]{2}$/, { error: "Country must be a two-letter code" }),
  weightGrams: z.int().min(MIN_WEIGHT).max(MAX_WEIGHT),
  deliveryType: z.enum(Object.keys(DELIVERY_RATIOS) as (keyof typeof DELIVERY_RATIOS)[]),
});

export type calculateQuotesDto = z.infer<typeof calculateQuotesSchema>;
