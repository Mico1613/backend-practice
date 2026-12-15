import { Injectable } from "@nestjs/common";
import { type GetQuotesDto } from "./dto/getQuotesDto.js";
import { COUNTRY_RATIOS, DELIVERY_RATIOS } from "./constants/index.js";

@Injectable()
export class ShippingService {
  getQuotes(getQuotesDto: GetQuotesDto) {
    return {
      price:
        Math.ceil(getQuotesDto.weightGrams / 1000) * 100 +
        COUNTRY_RATIOS[getQuotesDto.country] +
        DELIVERY_RATIOS[getQuotesDto.deliveryType],
      currency: "EUR",
    };
  }
}
