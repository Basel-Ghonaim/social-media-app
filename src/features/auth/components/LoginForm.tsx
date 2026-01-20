import { loginFields } from "../schemas/authFields";
// useAuthFlow imported arguments
import { useAuthFlow } from "../hooks/useAuthFlow";
import { loginService } from "../services/loginService";
import { loginRules } from "../utils/validation/authRules";
import { createLoginPayload } from "../utils/createAuthPayload";
// components
import { AuthInput } from "./AuthInput";
import { SubmitButton } from "./SubmitButton";

export function LoginForm() {
  const loginInput = Object.entries(loginFields);

  const { handleChange, formData, handleSubmit, isLoading, validateError } =
    useAuthFlow(loginFields, loginService, "login", loginRules);

  return (
    <form
      className="auth-card"
      onSubmit={(e) => handleSubmit(e, createLoginPayload(formData))}
    >
      <h2>Login</h2>
      {loginInput.map(([key, field]) => (
        <div key={key}>
          {field.type === "checkbox" ? (
            <label htmlFor="">
              {field.label}
              <input
                type={field.type}
                name={field.name}
                onChange={handleChange}
              />
            </label>
          ) : (
            <div className="auth-field">
              <AuthInput
                field={field}
                handleChange={handleChange}
                validateError={validateError}
              />
            </div>
          )}
        </div>
      ))}
      <SubmitButton label="Login" isLoading={isLoading} />
    </form>
  );
}
