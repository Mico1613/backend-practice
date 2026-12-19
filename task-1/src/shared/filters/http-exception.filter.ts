import { type ArgumentsHost, Catch, HttpException, HttpStatus, Logger } from "@nestjs/common";
import { BaseExceptionFilter, type HttpAdapterHost } from "@nestjs/core";
import { ERROR_CODES } from "../errors/error-codes.js";
import { ApiException } from "../errors/api.exception.js";

const INTERNAL_ERROR_TEXT = "Internal error";

@Catch()
export class HttpExceptionFilter extends BaseExceptionFilter<unknown> {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  constructor(adapterHost: HttpAdapterHost) {
    super(adapterHost.httpAdapter);
  }

  override catch(exception: unknown, host: ArgumentsHost): void {
    if (exception instanceof ApiException) {
      return super.catch(exception, host);
    }

    if (exception instanceof HttpException && exception.getStatus() < 500) {
      return super.catch(
        new ApiException(exception.getStatus(), {
          code: ERROR_CODES.HTTP_ERROR,
          message: exception.message,
        }),
        host,
      );
    }

    this.logger.error(exception);

    const status =
      exception instanceof HttpException ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;

    return super.catch(
      new ApiException(status, {
        code: ERROR_CODES.INTERNAL_ERROR,
        message: INTERNAL_ERROR_TEXT,
      }),
      host,
    );
  }
}
