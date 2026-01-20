import type { loginFields, registerFields } from "../schemas/authFields";

export type FieldType = "text" | "email" | "password" | "file" | "checkbox";

export interface FieldSchema {
  name: string;
  type: FieldType;
  placeholder?: string;
  label?: string;
}

export type FieldValue<T extends FieldType> = T extends "checkbox"
  ? boolean
  : T extends "file"
    ? File | null
    : string;

export type FormValue<T extends Record<string, FieldSchema>> = {
  [K in keyof T]: FieldValue<T[K]["type"]>;
};

export type ValidationRules<T extends Record<string, FieldSchema>> = {
  [K in keyof T]?: (
    value: FieldValue<T[K]["type"]>,
    values?: FormValue<T>,
  ) => string;
};

export type ValidationErrors<T> = {
  [K in keyof T]?: string;
};

export type LoginFields = typeof loginFields;
export type RegisterFields = typeof registerFields;
