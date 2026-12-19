import {
  Controller,
  Post,
  Body,
  UseGuards,
  HttpCode,
  HttpStatus,
  UsePipes,
  StandardSchemaValidationPipe,
  BadRequestException,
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
  calculateQuotes(@Body({ schema: calculateQuotesSchema }) body: calculateQuotesDto) {
    throw new BadRequestException();
    return this.shippingService.calculateQuotes(body);
  }
}
