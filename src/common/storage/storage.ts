import type { StorageKey } from "./storageKeys";

export const storage = {
  set: <T>(key: StorageKey, value: T): boolean => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.warn(error);
      return false;
    }
  },

  get: <T>(key: StorageKey): T | null => {
    try {
      const item = localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : null;
    } catch (error) {
      console.warn(error);
      return null;
    }
  },

  remove: (key: StorageKey): void => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.log("error in remove" + error);
    }
  },
};
