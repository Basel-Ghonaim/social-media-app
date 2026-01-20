// hooks
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../../../store/reduxHooks";
// auth slice
import {
  authSuccess,
  setAuthError,
  startAuthLoading,
} from "../../redux/authSlice";
// types
import type { RequestType } from "../../types/authSliceTypes";
import type { AuthResponse } from "../../types/serviceType";
// storage helper
import { createAuthStorage } from "../../utils/createAuthStorage";
import { authError } from "../../utils/error/authErrors";

export function useAuthActions<T>(
  authservice: (data: T) => Promise<AuthResponse>,
  requestType: RequestType
) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { saveToken, saveUser } = createAuthStorage();

  // authentication user in server and update redux state
  const auth = async (data: T) => {
    try {
      // start loading before the response arrives
      dispatch(startAuthLoading({ requestType }));
      const authResponse = await authservice(data);
      // store in localstorage
      saveToken(authResponse.token);
      saveUser(authResponse.user);
      // store in redux state
      dispatch(
        authSuccess({
          requestType,
          token: authResponse.token,
          user: authResponse.user,
        })
      );

      // navigate to home page
      navigate("/socialapp")
    } catch (error) {
      // store error in redux state
      const authErrors = authError(error);
      if (authErrors) {
        dispatch(setAuthError({ requestType, error: authErrors }));
      }
    }
  };

  return { auth };
}
