import { useNavigate } from "react-router-dom";
// auth
import { useAuthSession, useLogout } from "../features/auth";
// mui
import { Login, Logout } from "@mui/icons-material";
import { Button, CircularProgress } from "@mui/material";
import type { CSSProperties } from "@mui/material/styles";

export default function AuthToggleBtn() {
  const { handleLogout, isLoading } = useLogout();
  const navigate = useNavigate();

  const { token } = useAuthSession();

  const style: CSSProperties = {
    position: "fixed",
    top: "35px",
    right: "35px",
  };

  return (
    <>
      {token ? (
        <Button
          sx={style}
          onClick={handleLogout}
          color="error"
          startIcon={<Logout />}
          variant="outlined"
        >
          Logout
          {isLoading && <CircularProgress size="15px" color="inherit" />}
        </Button>
      ) : (
        <Button
          sx={style}
          onClick={() => navigate("/auth")}
          color="success"
          endIcon={<Login />}
          variant="outlined"
        >
          Sign In
        </Button>
      )}
    </>
  );
}
