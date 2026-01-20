// hooks
import { useState } from "react";
import { useNavigate } from "react-router-dom";
// components
import { LoginForm } from "../components/LoginForm";
import { RegisterForm } from "../components/RegisterForm";
// css
import "./auth.css";
// mui
import { Button } from "@mui/material";
import { Home } from "@mui/icons-material";

export function AuthPage() {
  const [isLoginPage, setIsLoginPage] = useState(true);
  const navigate = useNavigate();
  const handleGoToHomePage = () => navigate("/socialapp");

  return (
    <div className="auth-container">
      <Button
        sx={{
          position: "fixed",
          zIndex: 999,
          top: "35px",
          right: "35px",
          color: "#fff",
          borderColor: "#fff",
        }}
        variant="outlined"
        startIcon={<Home />}
        onClick={handleGoToHomePage}
      >
        Go To Home Page
      </Button>
      <div className={`form-wrapper `}>
        {isLoginPage ? <LoginForm /> : <RegisterForm />}
      </div>
      <p className="switch-text">
        {isLoginPage ? "Don't have an account?" : "Already have an account?"}{" "}
        <span className="switch-link" onClick={() => setIsLoginPage(!isLoginPage)}>
          {isLoginPage ? "Register" : "Login"}
        </span>
      </p>
    </div>
  );
}
