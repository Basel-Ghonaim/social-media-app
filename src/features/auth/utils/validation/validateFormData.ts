import type {
  ValidationErrors,
  FieldSchema,
  FormValue,
  ValidationRules,
} from "../../types/formTypes";

export function validateFormData<T extends Record<string, FieldSchema>>(
  data: FormValue<T>,
  rules: ValidationRules<T>
) {
  const errors: ValidationErrors<T> = {};

  for (const key in rules) {
    const rule = rules[key];
    if (!rule) continue;

    const value = data[key];
    const errMessage = rule(value, data);
    if (errMessage !== "") errors[key] = errMessage;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
