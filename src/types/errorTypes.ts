export type TypeError =
  | "network"
  | "server"
  | "validation"
  | "not_found"
  | "unauthorized"
  | "forbeden"
  | "canceled"
  | "timeout"
  | "econnaborted"
  | "bad_request"
  | "unknown";

export interface AppError {
  type: TypeError;
  message: string;
  status?: number;
  details?: unknown;
}
