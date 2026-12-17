import {
  Controller,
  Post,
  Body,
  UseGuards,
  HttpCode,
  HttpStatus,
  UsePipes,
  StandardSchemaValidationPipe,
} from "@nestjs/common";
import { ShippingService } from "./shipping.service.js";
import { calculateQuotesSchema, type calculateQuotesDto } from "./dto/calculateQuotesDto.js";
import { KeyGuard } from "../shared/guards/api-key.guard.js";

@Controller("v1/shipping")
@UseGuards(KeyGuard)
export class ShippingController {
  constructor(private readonly shippingService: ShippingService) {}

  @Post("quotes")
  @HttpCode(HttpStatus.OK)
  @UsePipes(StandardSchemaValidationPipe)
  calculateQuotes(@Body({ schema: calculateQuotesSchema }) body: calculateQuotesDto) {
    return this.shippingService.calculateQuotes(body);
  }
}
