import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
// types
import type { RequestType } from "../types/authSliceTypes";
import type {
  FieldSchema,
  ValidationErrors,
  ValidationRules,
} from "../types/formTypes";
import type { AuthResponse } from "../types/serviceType";
// hooks
import { useAuthStatus } from "./internal/useAuthStatus";
import { useAuthActions } from "./internal/useAuthActions";
import { useAuthSubmit } from "./internal/useAuthSubmit";
import { useForm } from "./internal/useForm";
import { useCleenUpError } from "./internal/useCleanUpError";
import { useToast } from "../../../common/ui/toast/useToast";
// utils
import { createAuthInitValue } from "../utils/createAuthInitValue";
import { validateFormData } from "../utils/validation/validateFormData";

export function useAuthFlow<T extends Record<string, FieldSchema>, Payload>(
  fields: T,
  service: (payload: Payload) => Promise<AuthResponse>,
  requestType: RequestType,
  rules: ValidationRules<T>,
) {
  const [validateError, setValidateError] = useState<ValidationErrors<T>>({});

  // Store the data when fields change.
  const { handleChange, formData } = useForm(createAuthInitValue(fields));

  // Preparing to send data to the server, updating it in Redux, and store token and user in localstorage
  const { auth } = useAuthActions(service, requestType);

  // checking the data before send it to server [on success => send data with post request] [on validate error => dont send request]
  const { handleSubmit } = useAuthSubmit(auth, setValidateError);

  // Preparing the status and error
  const { isLoading, isError, isSuccess, error } = useAuthStatus(requestType);

  // Cleen Up Errors after delay
  useCleenUpError(requestType, isError, 4000);

  // Show toast when there is an error
  const { handleOpen } = useToast();
  useEffect(() => {
    if (error) handleOpen(error.message, "error");
  }, [error, handleOpen]);

  // Proccessing handle change to reset validation error
  const proccessingHandleChange = (e: ChangeEvent<HTMLInputElement>) => {
    handleChange(e);
    const { name } = e.target;
    // resest validation error
    setValidateError((prev) => ({ ...prev, [name]: "" }));
  };

  // Proccessing handle submit to be ready for use in form
  const proccessingHandleSubmit = (e: FormEvent, payload: Payload) =>
    handleSubmit(e, validateFormData(formData, rules), payload);

  return {
    handleChange: proccessingHandleChange,
    formData,
    handleSubmit: proccessingHandleSubmit,
    validateError: validateError,
    isLoading,
    isError,
    isSuccess,
    responseError: error,
  };
}
