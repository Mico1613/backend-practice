import { HttpStatus } from "@nestjs/common";
import { ERROR_CODES } from "./error-codes.js";

export const generateErrorBody = ({
  details,
  code = ERROR_CODES.UNKNOWN_ERROR,
  statusCode,
}: {
  details: string | string[];
  code: string;
  statusCode: HttpStatus;
}) => ({ details, code, statusCode });
