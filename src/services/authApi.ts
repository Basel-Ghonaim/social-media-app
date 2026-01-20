import axios from "axios";
import { api } from "./api";
import { storage } from "../common/storage/storage";

export const authApi = axios.create({
  ...api.defaults,
});

authApi.interceptors.request.use((config) => {
  const token = storage.get("auth-token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

authApi.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (axios.isAxiosError(error)) throw error;
  }
);
