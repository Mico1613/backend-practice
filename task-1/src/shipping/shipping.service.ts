import { HttpStatus, Injectable } from "@nestjs/common";
import { type calculateQuotesDto } from "./dto/calculateQuotesDto.js";
import { COUNTRY_RATIOS, DELIVERY_RATIOS } from "./constants/index.js";
import { ERROR_CODES } from "../shared/errors/error-codes.js";
import { isSupportedCountry } from "./shared/is-supported-country.js";
import { ApiException } from "../shared/errors/api.exception.js";

@Injectable()
export class ShippingService {
  calculateQuotes(body: calculateQuotesDto) {
    const countryCode = body.country.toUpperCase();
    if (!isSupportedCountry(countryCode)) {
      throw new ApiException(HttpStatus.UNPROCESSABLE_ENTITY, {
        message: "Shipping is unavailable",
        code: ERROR_CODES.UNSUPPORTED_COUNTRY,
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
