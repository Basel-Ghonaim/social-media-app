import { useEffect } from "react";
import { useAppDispatch } from "../../../../store/reduxHooks";
import type { RequestType } from "../../types/authSliceTypes";
import { clearAuthError } from "../../redux/authSlice";

export function useCleenUpError(
  requestType: RequestType,
  isError: boolean,
  delay = 5000
) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!isError) return;

    const timer = setTimeout(
      () => dispatch(clearAuthError({ requestType })),
      delay
    );

    return () => {
      clearTimeout(timer);
      dispatch(clearAuthError({ requestType }));
    };
  }, [isError, dispatch, requestType, delay]);
}
