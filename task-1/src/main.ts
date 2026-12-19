import { HttpAdapterHost, NestFactory } from "@nestjs/core";
import { NodeAdapter } from "@nestjs/platform-node";
import { AppModule } from "./app.module.js";
import { HttpExceptionFilter } from "./shared/filters/http-exception.filter.js";
import { HttpStatus, StandardSchemaValidationPipe } from "@nestjs/common";
import { ApiException } from "./shared/errors/api.exception.js";
import { ERROR_CODES } from "./shared/errors/error-codes.js";

async function bootstrap() {
  const app = await NestFactory.create(AppModule, new NodeAdapter());
  app.useGlobalPipes(
    new StandardSchemaValidationPipe({
      exceptionFactory: (issues) =>
        new ApiException(HttpStatus.BAD_REQUEST, {
          code: ERROR_CODES.VALIDATION_ERROR,
          message: "Request validation failed",
          details: issues.map((issue) => ({
            field: (issue.path?.[0] as string) ?? "unknown",
            message: issue.message,
          })),
        }),
    }),
  );
  app.useGlobalFilters(new HttpExceptionFilter(app.get(HttpAdapterHost)));
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
