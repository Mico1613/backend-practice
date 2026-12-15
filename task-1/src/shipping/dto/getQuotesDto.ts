import { z } from "zod";
import { COUNTRY_RATIOS, DELIVERY_RATIOS, MAX_WEIGHT, MIN_WEIGHT } from "../constants/index.js";

export const getQuotesSchema = z.object({
  country: z.enum(Object.keys(COUNTRY_RATIOS) as (keyof typeof COUNTRY_RATIOS)[]),
  weightGrams: z.int().min(MIN_WEIGHT).max(MAX_WEIGHT),
  deliveryType: z.enum(Object.keys(DELIVERY_RATIOS) as (keyof typeof DELIVERY_RATIOS)[]),
});

export type GetQuotesDto = z.infer<typeof getQuotesSchema>;
