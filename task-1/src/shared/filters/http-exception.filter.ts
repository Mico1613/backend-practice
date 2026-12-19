import {
  type ArgumentsHost,
  BadRequestException,
  Catch,
  HttpException,
  InternalServerErrorException,
  Logger,
} from "@nestjs/common";
import { BaseExceptionFilter, type HttpAdapterHost } from "@nestjs/core";
import { ERROR_CODES } from "../errors/error-codes.js";
import { ApiException } from "../errors/api.exception.js";

@Catch()
export class HttpExceptionFilter extends BaseExceptionFilter<unknown> {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  constructor(private readonly adapterHost: HttpAdapterHost) {
    super(adapterHost.httpAdapter);
  }

  override catch(exception: unknown, host: ArgumentsHost): void {
    const { httpAdapter } = this.adapterHost;
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();

    if (httpAdapter.isHeadersSent(response)) {
      httpAdapter.end(response);
      return;
    }

    if (exception instanceof ApiException) {
      return super.catch(exception, host);
    }

    if (exception instanceof HttpException) {
      const error = exception.getResponse();
      return super.catch(
        new BadRequestException({
          code: ERROR_CODES.BAD_REQUEST,
          message: typeof error === "object" && "message" in error ? error.message : "Bad request",
        }),
        host,
      );
    }

    this.logger.error(exception);
    super.catch(
      new InternalServerErrorException({
        message: "Internal error",
        code: ERROR_CODES.INTERNAL_ERROR,
      }),
      host,
    );
  }
}
