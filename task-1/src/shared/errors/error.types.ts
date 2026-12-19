import type { ERROR_CODES } from "./error-codes.js";

export interface ErrorDetail {
  field: string;
  message: string;
}

export interface ErrorResponse {
  code: ERROR_CODES;
  message: string;
  details?: ErrorDetail[];
}
