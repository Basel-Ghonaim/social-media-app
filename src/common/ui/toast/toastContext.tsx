import type { AlertColor } from "@mui/material";
import { createContext } from "react";

interface DefaultValue {
  open: boolean;
  handleOpen: (message: string, severity: AlertColor, delay?: number) => void;
}

const defaultToastValue: DefaultValue = {
  open: false,
  handleOpen: () => {},
};

export const ToastContext = createContext(defaultToastValue);
