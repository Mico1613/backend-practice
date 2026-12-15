export const MIN_WEIGHT = 1;
export const MAX_WEIGHT = 30_000;

export const COUNTRY_RATIOS = {
  LV: 300,
  LT: 400,
  EE: 400,
  DE: 600,
} as const;

export const DELIVERY_RATIOS = {
  standard: 0,
  express: 500,
} as const;
