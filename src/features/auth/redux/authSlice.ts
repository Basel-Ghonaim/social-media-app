import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  AuthErrorPayload,
  AuthPayload,
  AuthState,
  LoginSuccessPayload,
  RequestType,
} from "../types/authSliceTypes";
import { getAuthStorage } from "../../../common/storage/getStorage";

const { token, user } = getAuthStorage();

const initialState: AuthState = {
  loggedIn: !!token,
  user: user,
  token: token,
  requests: {
    login: {
      status: "idle",
      error: null,
    },
    register: {
      status: "idle",
      error: null,
    },
    logout: {
      status: "idle",
      error: null,
    },
  },
};
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // authentication success => - storing tokens and user data and success status & - cleen up error state
    authSuccess(state, action: PayloadAction<LoginSuccessPayload>) {
      const { token, user, requestType } = action.payload;
      const request = state.requests[requestType];
      // update states
      state.token = token;
      state.user = user;
      state.loggedIn = true;
      request.status = "success";
      // cleen up error state
      request.error = null;
    },
    //  Loading => - storing loading status  & - cleen up error state
    startAuthLoading(state, action: PayloadAction<AuthPayload>) {
      const { requestType } = action.payload;
      const request = state.requests[requestType];
      request.status = "loading";
      // cleen up error state
      request.error = null;
    },
    // error => - storing error status & - set Error in error state
    setAuthError(state, action: PayloadAction<AuthErrorPayload>) {
      const { error, requestType } = action.payload;
      const request = state.requests[requestType];
      request.error = error;
      request.status = "error";
    },
    // cleen up error
    clearAuthError(state, action: PayloadAction<AuthPayload>) {
      const { requestType } = action.payload;
      state.requests[requestType].error = null;
      state.requests[requestType].status = "idle";
    },
    // logout => cleen up all states
    logout(state) {
      const request = state.requests;
      // cleenup states
      state.token = null;
      state.user = null;
      state.loggedIn = false;

      Object.keys(request).map((k: string) => {
        const key = k as RequestType;
        request[key].status = "idle";
        request[key].error = null;
      });
    },
  },
});

export const authReducers = authSlice.reducer;
export const {
  authSuccess,
  startAuthLoading,
  setAuthError,
  clearAuthError,
  logout,
} = authSlice.actions;
