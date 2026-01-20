import { type Dispatch, type FormEvent, type SetStateAction } from "react";
import type { ValidationErrors } from "../../types/formTypes";

export function useAuthSubmit<PayloadType, K>(
  authentication: (payload: PayloadType) => void,
  setError: Dispatch<SetStateAction<ValidationErrors<K>>>
) {
  const handleSubmit = (
    e: FormEvent,
    validation: { isValid: boolean; errors: ValidationErrors<K> },
    payload: PayloadType
  ) => {
    e.preventDefault();

    // on reject dont dont send request and store errors
    if (!validation.isValid) {
      setError(validation.errors);
      return;
    }

    authentication(payload);
  };

  return { handleSubmit };
}
