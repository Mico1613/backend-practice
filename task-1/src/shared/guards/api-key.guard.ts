import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
  HttpStatus,
} from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { Observable } from "rxjs";
import { generateErrorBody } from "../error-format-generator.js";
import { ERROR_CODES } from "../error-codes.js";

@Injectable()
export class KeyGuard implements CanActivate {
  constructor(private readonly configService: ConfigService) {}

  canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
    const req = context.switchToHttp().getRequest();
    if (req.headers["x-api-key"] === this.configService.get("X_API_KEY")) {
      return true;
    }
    throw new UnauthorizedException(
      generateErrorBody({
        message: "No correct key passed",
        error: ERROR_CODES.UNATHORIZED,
        statusCode: HttpStatus.UNAUTHORIZED,
      }),
    );
  }
}
