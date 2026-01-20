import { storage } from "../../../common/storage/storage";
import { STORAGE_KEYS } from "../../../common/storage/storageKeys";

export const createAuthStorage = () => {
  const saveToken = <T>(token: T) => storage.set(STORAGE_KEYS.TOKEN, token);
  const saveUser = <T>(user: T) => storage.set(STORAGE_KEYS.USER, user);

  const removeAll = () => {
    storage.remove(STORAGE_KEYS.TOKEN);
    storage.remove(STORAGE_KEYS.USER);
  };

  return { saveToken, saveUser, removeAll };
};
