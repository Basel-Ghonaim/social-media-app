import type { AppError } from "../../../types/errorTypes";
import type { Status } from "../../../types/globaltypes";
import type { User } from "./serviceType";

// slice types
export interface AuthRequestState {
  status: Status;
  error: AppError | null;
}
export interface AuthState {
  loggedIn: boolean;
  user: User | null;
  token: string | null;
  requests: {
    login: AuthRequestState;
    register: AuthRequestState;
    logout: AuthRequestState;
  };
}

// payload types
export type RequestType = keyof AuthState["requests"];
export interface AuthPayload {
  requestType: RequestType;
}
export interface AuthErrorPayload extends AuthPayload {
  error: AppError | null;
}
export interface LoginSuccessPayload extends AuthPayload {
  user: User;
  token: string;
}
