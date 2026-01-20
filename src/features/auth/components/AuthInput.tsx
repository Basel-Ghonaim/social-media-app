import type { ChangeEvent } from "react";
import type { FieldSchema, ValidationErrors } from "../types/formTypes";

type AuthInputProps = {
  validateError: ValidationErrors<Record<string, string>>;
  field: FieldSchema;
  handleChange: (e: ChangeEvent<HTMLInputElement>) => void;
};

export function AuthInput({
  validateError,
  field,
  handleChange,
}: AuthInputProps) {
  return (
    <>
      <input
        className={`auth-input ${
          validateError ? validateError[field.name] && "auth-input-failed" : ""
        }`}
        type={field.type}
        name={field.name}
        placeholder={field.placeholder}
        onChange={handleChange}
      />
      <p className="auth-error-message">{validateError[field.name]}</p>
    </>
  );
}
