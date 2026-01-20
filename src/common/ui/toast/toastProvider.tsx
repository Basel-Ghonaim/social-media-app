import { Alert, Collapse, type AlertColor } from "@mui/material";
import { useCallback, useState, type ReactNode } from "react";
import { ToastContext } from "./toastContext";

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [open, setOpen] = useState<boolean>(false);
  const [message, setMessage] = useState<string>("");
  const [severity, setSeverity] = useState<AlertColor>("error");

  const handleOpen = useCallback(
    (message: string, severity: AlertColor, delay = 3000) => {
      setOpen(true);
      setMessage(message);
      setSeverity(severity);

      setTimeout(() => {
        setOpen(false);
        setMessage("");
      }, delay);
    },
    []
  );

  const handleClose = () => {
    setOpen(false);
    setMessage("");
  };

  return (
    <ToastContext.Provider value={{ open, handleOpen }}>
      <Collapse
        sx={{ position: "absolute", bottom: "10px", left: "10px" }}
        in={open}
      >
        <Alert
          onClose={handleClose}
          severity={severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {message}
        </Alert>
      </Collapse>
      {children}
    </ToastContext.Provider>
  );
};
