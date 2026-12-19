import { HttpException, HttpStatus } from "@nestjs/common";
import { ErrorResponse } from "./error.types.js";

export class ApiException extends HttpException {
  constructor(status: HttpStatus, errorResponse: ErrorResponse) {
    super(errorResponse, status);
  }
}
