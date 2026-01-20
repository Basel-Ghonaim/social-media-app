import type { FieldSchema, FormValue } from "../types/formTypes";

export const createAuthInitValue = <T extends Record<string, FieldSchema>>(
  fields: T
): FormValue<T> => {
  return Object.fromEntries(
    Object.values(fields).map((field) => {
      const value =
        field.type === "checkbox"
          ? false
          : field.type === "file"
          ? (null as File | null)
          : "";
      return [field.name, value];
    })
  ) as FormValue<T>;
};
