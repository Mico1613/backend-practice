import {
  type ArgumentsHost,
  Catch,
  HttpException,
  InternalServerErrorException,
  Logger,
} from "@nestjs/common";
import { BaseExceptionFilter, type HttpAdapterHost } from "@nestjs/core";
import { ERROR_CODES } from "../error-codes.js";
import { log } from "node:console";

@Catch()
export class HttpExceptionFilter extends BaseExceptionFilter<unknown> {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  constructor(private readonly adapterHost: HttpAdapterHost) {
    super();
  }

  override catch(exception: unknown, host: ArgumentsHost): void {
    const { httpAdapter } = this.adapterHost;
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const httpException = this.toHttpException(exception);

    if (httpAdapter.isHeadersSent(response)) {
      httpAdapter.end(response);
      return;
    }

    const statusCode = httpException.getStatus();
    const payload = httpException.getResponse();
    log(payload);
    const details = typeof payload === "string" ? { message: payload } : payload;
    const message =
      "message" in details &&
      (typeof details["message"] === "string" || Array.isArray(details["message"]))
        ? details.message
        : httpException.message;
    const code =
      "error" in details &&
      typeof details.error === "string" &&
      Object.hasOwn(ERROR_CODES, details.error)
        ? details.error
        : ERROR_CODES.UNKNOWN_ERROR;

    httpAdapter.reply(
      response,
      {
        details: message,
        code,
      },
      statusCode,
    );
  }

  private toHttpException(exception: unknown): HttpException {
    if (exception instanceof HttpException) {
      return exception;
    }
    if (this.isHttpError(exception)) {
      return new HttpException(this.getHttpErrorMessage(exception), exception.statusCode);
    }
    this.logger.error(exception);
    return new InternalServerErrorException();
  }
}
