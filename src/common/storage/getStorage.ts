import type { User } from "../../features/auth/types/serviceType";
import { storage } from "./storage";

export const getAuthStorage = () => {
  const token: string | null = storage.get("auth-token") || null;
  const user: User | null = storage.get("auth-user") || null;
  return { token, user };
};
