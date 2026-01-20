import type { AppError } from "./errorTypes";

export type Status = "idle" | "success" | "loading" | "error";

export interface RequestState {
  status: Status;
  error: AppError | null;
}
