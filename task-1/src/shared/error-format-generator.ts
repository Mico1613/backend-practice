import { HttpStatus } from "@nestjs/common";
import { ERROR_CODES } from "./error-codes.js";

export const generateErrorBody = ({
  message,
  error = ERROR_CODES.UNKNOWN_ERROR,
  statusCode,
}: {
  message: string;
  error?: string;
  statusCode: HttpStatus;
}) => ({ message, error, statusCode });
