import { HttpAdapterHost, NestFactory } from "@nestjs/core";
import { NodeAdapter } from "@nestjs/platform-node";
import { AppModule } from "./app.module.js";
import {
  BadRequestException,
  HttpException,
  HttpStatus,
  StandardSchemaValidationPipe,
  UnprocessableEntityException,
} from "@nestjs/common";
import { HttpExceptionFilter } from "./shared/filters/http-exception.filter.js";
import { log } from "node:console";
import { ERROR_CODES } from "./shared/error-codes.js";
import { generateErrorBody } from "./shared/error-format-generator.js";

async function bootstrap() {
  const app = await NestFactory.create(AppModule, new NodeAdapter());
  app.useGlobalFilters(new HttpExceptionFilter(app.get(HttpAdapterHost)));
  app.useGlobalPipes(
    new StandardSchemaValidationPipe({
      exceptionFactory: (issues) => {
        if (issues.every((issue) => issue?.path?.[0] === "country")) {
          return new UnprocessableEntityException(
            generateErrorBody({
              message: "Shipping is unavailable",
              error: ERROR_CODES.UNSUPPORTED_COUNTRY,
              statusCode: HttpStatus.UNPROCESSABLE_ENTITY,
            }),
          );
        }
        return new BadRequestException({
          errors: issues.map((issue) =>
            generateErrorBody({
              message: issue.message,
              statusCode: HttpStatus.BAD_REQUEST,
            }),
          ),
        });
      },
    }),
  );
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
