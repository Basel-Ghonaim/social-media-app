import { useAppSelector } from "../../../store/reduxHooks";
import { authSelectors } from "../redux/authSelectors";

export function useAuthSession() {
  const { loggedIn, token, user } = useAppSelector(authSelectors);

  return { isLogin: loggedIn, token, user };
}
