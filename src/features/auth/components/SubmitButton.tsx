import { CircularProgress } from "@mui/material";

interface SubmitButtonProps {
  label: string;
  isLoading: boolean;
}
export function SubmitButton({ label, isLoading }: SubmitButtonProps) {
  return (
    <button className="auth-btn" type="submit" disabled={isLoading}>
      {label}
      {isLoading && <CircularProgress size="15px" color="inherit" />}
    </button>
  );
}
