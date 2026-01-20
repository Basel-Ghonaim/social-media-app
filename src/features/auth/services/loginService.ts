import type { AxiosResponse } from "axios";
import { authApi } from "../../../services/authApi";
import type { AuthResponse, LoginData } from "../types/serviceType";

export async function loginService(data: LoginData): Promise<AuthResponse> {
  const response: AxiosResponse<AuthResponse> = await authApi.post(
    "login",
    data,
  );
  return response.data;
}
