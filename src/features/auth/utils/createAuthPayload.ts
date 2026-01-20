import type {
  FormValue,
  LoginFields,
  RegisterFields,
} from "../types/formTypes";
import type { LoginData, RegisterData } from "../types/serviceType";

type LoginCredentialsValues = FormValue<LoginFields>;
type RegiseterCredentialsValues = FormValue<RegisterFields>;

// create login payload
export const createLoginPayload = (
  formData: LoginCredentialsValues
): LoginData => {
  return {
    username: formData.username,
    password: formData.password,
  };
};

// create register payload
export const createRegisterPayload = (
  credentials: RegiseterCredentialsValues
): RegisterData => {
  return {
    username: credentials.username,
    password: credentials.password,
    email: credentials.email,
    name: credentials.name,
    profile_image: credentials.profile_image,
  };
};
