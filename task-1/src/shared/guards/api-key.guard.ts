import { Injectable, CanActivate, ExecutionContext, HttpStatus } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { ERROR_CODES } from "../errors/error-codes.js";
import { ApiException } from "../errors/api.exception.js";

@Injectable()
export class KeyGuard implements CanActivate {
  constructor(private readonly configService: ConfigService) {}

  canActivate(context: ExecutionContext) {
    const req = context.switchToHttp().getRequest();
    if (req.headers["x-api-key"] === this.configService.getOrThrow("X_API_KEY")) {
      return true;
    }
    throw new ApiException(HttpStatus.UNAUTHORIZED, {
      message: "Invalid or missing API key",
      code: ERROR_CODES.UNAUTHORIZED,
    });
  }
}
