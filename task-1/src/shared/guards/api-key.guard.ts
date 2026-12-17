import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
  HttpStatus,
} from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { generateErrorBody } from "../error-format-generator.js";
import { ERROR_CODES } from "../error-codes.js";

@Injectable()
export class KeyGuard implements CanActivate {
  constructor(private readonly configService: ConfigService) {}

  canActivate(context: ExecutionContext) {
    const req = context.switchToHttp().getRequest();
    if (req.headers["x-api-key"] === this.configService.getOrThrow("X_API_KEY")) {
      return true;
    }
    throw new UnauthorizedException({
      message: "Invalid or missing API key",
      error: ERROR_CODES.UNAUTHORIZED,
    });
  }
}
