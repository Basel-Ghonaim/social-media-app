import { AxiosError } from "axios";
import type { AppError } from "../../../../types/errorTypes";
import { createGlobalErrorHandler } from "../../../../common/utils/error/createGlobalErrorHandler";
import { createUnknownError } from "../../../../common/utils/error/createUnknownError";

export function authError(error: unknown): AppError {
  const globalError = createGlobalErrorHandler(error);

  if (globalError) return globalError;

  if (error instanceof AxiosError) {
    const messages = error.response?.data.message || error.message;
    const status = error.response?.status;

    switch (status) {
      case 400:
        return {
          type: "bad_request",
          message: messages,
          details: error,
          status,
        };
      case 422:
        return {
          type: "validation",
          message: messages,
          status,
        };

      default:
        return {
          type: "unknown",
          message: "somthing went wrong",
          details: error,
        };
    }
  }

  // other errors
  if (error instanceof Error)
    return { type: "unknown", message: error.message, details: error };

  return createUnknownError(error);
}
