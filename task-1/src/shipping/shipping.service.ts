import { Injectable, UnprocessableEntityException } from "@nestjs/common";
import { type calculateQuotesDto } from "./dto/calculateQuotesDto.js";
import { COUNTRY_RATIOS, DELIVERY_RATIOS } from "./constants/index.js";
import { ERROR_CODES } from "../shared/error-codes.js";

@Injectable()
export class ShippingService {
  calculateQuotes(body: calculateQuotesDto) {
    const countryCode = body.country.toUpperCase();
    const isCountryCode = (code: string): code is keyof typeof COUNTRY_RATIOS =>
      Object.hasOwn(COUNTRY_RATIOS, code);
    if (!isCountryCode(countryCode)) {
      throw new UnprocessableEntityException({
        message: "Shipping in unavailable",
        error: ERROR_CODES.UNSUPPORTED_COUNTRY,
      });
    }
    return {
      price:
        Math.ceil(body.weightGrams / 1000) * 100 +
        COUNTRY_RATIOS[countryCode] +
        DELIVERY_RATIOS[body.deliveryType],
      currency: "EUR",
    };
  }
}
