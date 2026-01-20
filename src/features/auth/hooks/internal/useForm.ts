import { useState, type ChangeEvent } from "react";
import type { FieldSchema, FormValue } from "../../types/formTypes";

export function useForm<T extends Record<string, FieldSchema>>(
  initValue: FormValue<T>
) {
  const [formData, setFormData] = useState(initValue);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, files, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" ? checked : type === "file" ? files?.[0] : value,
    }));
  };

  return { formData, handleChange };
}
