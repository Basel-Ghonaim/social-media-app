import { configureStore } from "@reduxjs/toolkit";
import { postsReducers } from "../features/posts/redux/postsSlice";
import { authReducers } from "../features/auth/redux/authSlice";

export const reduxStore = configureStore({
  reducer: { posts: postsReducers, auth: authReducers },
});

export type RootState = ReturnType<typeof reduxStore.getState>;
export type AppDispatch = typeof reduxStore.dispatch;
