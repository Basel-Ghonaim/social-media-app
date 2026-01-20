import { Navigate, Route, Routes } from "react-router-dom";
// layout
import { layoutPages } from "./layoutRouter";
import MainLayout from "../layout/MainLayout";
// auth
import { AuthPage } from "../features/auth";
import { useAuthSession } from "../features/auth";

export default function AppRouter() {
  const { isLogin } = useAuthSession();

  return (
    <>
      <Routes>
        {/* Authentication Route */}
        <Route
          path="/auth"
          element={isLogin ? <Navigate to="/socialapp" /> : <AuthPage />}
        />
        {/* Layout Route */}
        <Route path="/socialapp" element={<MainLayout />}>
          {layoutPages.map(({ path, element }) => (
            <Route key={path} path={path} element={element} />
          ))}
        </Route>
      </Routes>
    </>
  );
}
