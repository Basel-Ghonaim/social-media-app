import type { loginFields, registerFields } from "../../schemas/authFields";
import type { ValidationRules } from "../../types/formTypes";
import { authMessages } from "./authMessages";

type LoginRules = ValidationRules<typeof loginFields>;
type RegisterRules = ValidationRules<typeof registerFields>;

const {
  required,
  usernameLength,
  passwordLength,
  invalidEmail,
  passwordMismatch,
  requiredImage,
} = authMessages;

export const loginRules: LoginRules = {
  username: (v) =>
    !v ? required : v.length < 4 || v.length > 16 ? usernameLength : "",
  password: (v) =>
    !v ? required : v.length < 6 || v.length > 16 ? passwordLength : "",
};

export const registerRules: RegisterRules = {
  name: (v) =>
    !v ? required : v.length < 4 || v.length > 16 ? usernameLength : "",
  username: (v) =>
    !v ? required : v.length < 4 || v.length > 16 ? usernameLength : "",
  password: (v) =>
    !v ? required : v.length < 6 || v.length > 16 ? passwordLength : "",

  email: (v) => (!v ? required : !v.includes("@") ? invalidEmail : ""),
  confirmPassword: (v, values) =>
    !v ? required : v !== values?.password ? passwordMismatch : "",
  profile_image: (v) => (!v ? requiredImage : ""),
};
