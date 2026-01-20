import type { AppError } from "../../../types/errorTypes";

export function createNotFoundError(
  message: string,
  error?: unknown,
): AppError {
  return { type: "not_found", message: message, status: 404, details: error };
}
