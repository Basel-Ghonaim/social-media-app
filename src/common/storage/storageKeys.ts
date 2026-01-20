export const STORAGE_KEYS = {
  TOKEN: "auth-token",
  USER: "auth-user",
} as const;

export type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];
