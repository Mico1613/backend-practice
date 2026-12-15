import { Controller, Post, Body, UseGuards } from "@nestjs/common";
import { ShippingService } from "./shipping.service.js";
import { getQuotesSchema, type GetQuotesDto } from "./dto/getQuotesDto.js";
import { KeyGuard } from "../shared/guards/api-key.guard.js";

@Controller("v1/shipping")
@UseGuards(KeyGuard)
export class ShippingController {
  constructor(private readonly shippingService: ShippingService) {}

  @Post("quotes")
  getQuotes(@Body({ schema: getQuotesSchema }) body: GetQuotesDto) {
    return this.shippingService.getQuotes(body);
  }
}
