// hooks
import { useAppDispatch } from "../../../store/reduxHooks";
import { useAuthStatus } from "./internal/useAuthStatus";
import { useCleenUpError } from "./internal/useCleanUpError";
import { useToast } from "../../../common/ui/toast/useToast";
// state
import { logout, setAuthError, startAuthLoading } from "../redux/authSlice";
// service
import { logoutService } from "../services/logoutService";
// types
import type { RequestType } from "../types/authSliceTypes";
// utils
import { createAuthStorage } from "../utils/createAuthStorage";
import { authError } from "../utils/error/authErrors";
import { useEffect } from "react";

export function useLogout() {
  const dispatch = useAppDispatch();
  const requestType: RequestType = "logout";

  const { removeAll } = createAuthStorage();

  const { isError, isLoading, isSuccessLogout, error } =
    useAuthStatus(requestType);

  const handleLogout = async () => {
    // start loading
    dispatch(startAuthLoading({ requestType }));
    try {
      // logout request
      await logoutService();
      // Remove local storage only after server logout success
      removeAll();
      // update state in redux
      dispatch(logout());
    } catch (error: unknown) {
      const errors = authError(error);
      if (errors)
        dispatch(
          setAuthError({
            requestType,
            error: errors,
          }),
        );
    }
  };

  // cleen up error after the delay
  useCleenUpError(requestType, isError, 5000);

  // on error show toast
  const { handleOpen } = useToast();
  useEffect(() => {
    if (error) handleOpen(error.message, "error", 3000);
  }, [error, handleOpen]);

  return {
    handleLogout,
    isError,
    isLoading,
    isSuccess: isSuccessLogout,
  };
}
