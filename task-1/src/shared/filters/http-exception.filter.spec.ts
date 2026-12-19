import {
  BadRequestException,
  Controller,
  Get,
  HttpStatus,
  type INestApplication,
} from "@nestjs/common";
import { HttpAdapterHost } from "@nestjs/core";
import { NodeAdapter } from "@nestjs/platform-node";
import { Test } from "@nestjs/testing";
import { ERROR_CODES } from "../errors/error-codes.js";
import { HttpExceptionFilter } from "./http-exception.filter.js";

@Controller()
class ErrorTestController {
  @Get("validation-error")
  validationError() {
    throw new BadRequestException({ errors: [{ field: "country", message: "Invalid country" }] });
  }

  @Get("unexpected-error")
  unexpectedError() {
    throw new Error("Internal failure details");
  }
}

describe(HttpExceptionFilter.name, () => {
  const adapter = new NodeAdapter();
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [ErrorTestController],
    }).compile();
    app = moduleRef.createNestApplication(adapter, { logger: false });
    app.useGlobalFilters(new HttpExceptionFilter(app.get(HttpAdapterHost)));
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it("keeps the validation details and the original HTTP status", async () => {
    const response = await adapter.inject({ method: "GET", url: "/validation-error" });

    expect(response.statusCode).toBe(HttpStatus.BAD_REQUEST);
    expect(response.json()).toMatchObject({
      statusCode: HttpStatus.BAD_REQUEST,
      message: expect.any(String),
      error: ERROR_CODES.UNKNOWN_ERROR,
      errors: [{ field: "country", message: "Invalid country" }],
      timestamp: expect.any(String),
      path: "/validation-error",
    });
  });

  it("formats an unexpected exception as a generic HTTP 500", async () => {
    const response = await adapter.inject({ method: "GET", url: "/unexpected-error" });

    expect(response.statusCode).toBe(HttpStatus.INTERNAL_SERVER_ERROR);
    expect(response.json()).toMatchObject({
      statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
      message: "Internal Server Error",
      error: ERROR_CODES.UNKNOWN_ERROR,
    });
    expect(response.payload).not.toContain("Internal failure details");
  });
});
