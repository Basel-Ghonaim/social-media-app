import { useAppSelector } from "../../../../store/reduxHooks";
import { authSelectors } from "../../redux/authSelectors";
import type { RequestType } from "../../types/authSliceTypes";

export const useAuthStatus = (type: RequestType) => {
  const { requests } = useAppSelector(authSelectors);

  const { error, status } = requests[type];

  return {
    isLoading: status === "loading",
    isError: status === "error",
    isSuccess: status === "success",
    isSuccessLogout: status === "idle",
    error,
  };
};
