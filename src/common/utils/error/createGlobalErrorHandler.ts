import axios from "axios";
import type { AppError } from "../../../types/errorTypes";

export function createGlobalErrorHandler(error: unknown): AppError | undefined {
  if (axios.isAxiosError(error)) {
    // Canceled Error
    if (error.code === "ERR_CANCELED")
      return { type: "canceled", message: "canceled requests" };
    // Network Error
    if (error.code === "ERR_NETWORK")
      return { type: "network", message: "network not connections" };

    const status = error.response?.status;

    if (status) {
      // UnAuthorized Error
      if (status === 401)
        return { type: "unauthorized", message: "unauthorized", status };

      // Server Error
      if (status >= 500)
        return { type: "server", message: "server errors", status };
    }
  }
}
