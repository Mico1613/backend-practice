import { HttpAdapterHost, NestFactory } from "@nestjs/core";
import { NodeAdapter } from "@nestjs/platform-node";
import { AppModule } from "./app.module.js";
import { HttpExceptionFilter } from "./shared/filters/http-exception.filter.js";

async function bootstrap() {
  const app = await NestFactory.create(AppModule, new NodeAdapter());
  app.useGlobalFilters(new HttpExceptionFilter(app.get(HttpAdapterHost)));
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
