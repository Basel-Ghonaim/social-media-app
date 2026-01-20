import { authApi } from "../../../services/authApi";

export const logoutService = async (): Promise<void> =>
  await authApi.post("/logout");
