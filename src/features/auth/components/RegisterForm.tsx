// schemas
import { registerFields } from "../schemas/authFields";

// useAuthFlow arguments
import { useAuthFlow } from "../hooks/useAuthFlow";
import { registerService } from "../services/registerService";
import { registerRules } from "../utils/validation/authRules";
import { createRegisterPayload } from "../utils/createAuthPayload";

// components
import { SubmitButton } from "./SubmitButton";
import { AuthInput } from "./AuthInput";

export function RegisterForm() {
  const registerInput = Object.entries(registerFields);

  // custom hooks
  const { handleChange, handleSubmit, formData, isLoading, validateError } =
    useAuthFlow(registerFields, registerService, "register", registerRules);

  return (
    <form
      className="auth-card"
      onSubmit={(e) => handleSubmit(e, createRegisterPayload(formData))}
    >
      <h2>Register</h2>
      <div className="input-container">
        {registerInput.map(([key, field]) => (
          <div className="input-control" key={key}>
            {field.type === "file" ? (
              <label htmlFor="profile_image">
                <AuthInput
                  field={field}
                  handleChange={handleChange}
                  validateError={validateError}
                />
              </label>
            ) : (
              <AuthInput
                field={field}
                handleChange={handleChange}
                validateError={validateError}
              />
            )}
          </div>
        ))}
      </div>
      <SubmitButton label="Register" isLoading={isLoading} />
    </form>
  );
}
