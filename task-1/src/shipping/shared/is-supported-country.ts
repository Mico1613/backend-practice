import { COUNTRY_RATIOS } from "../constants/index.js";

export const isSupportedCountry = (code: string): code is keyof typeof COUNTRY_RATIOS =>
  Object.hasOwn(COUNTRY_RATIOS, code);
