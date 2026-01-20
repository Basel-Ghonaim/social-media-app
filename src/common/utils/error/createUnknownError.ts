import type { AppError } from "../../types/errorTypes";

export const createUnknownError = (error: unknown): AppError => {
  return { type: "unknown", message: "somthing went wrong", details: error };
};
