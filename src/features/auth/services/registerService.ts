import type { AxiosResponse } from "axios";
import { api } from "../../../services/api";
import type { AuthResponse, RegisterData } from "../types/serviceType";

export async function registerService(
  data: RegisterData
): Promise<AuthResponse> {
  const response: AxiosResponse<AuthResponse> = await api.post(
    "register",
    data,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
  return response.data;
}
