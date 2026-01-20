import { CircularProgress } from "@mui/material";

export default function MainLoading() {
  return (
    <CircularProgress
      size="3rem"
      sx={{
        position: "fixed",
        top: "50%",
        left: "50%",
        width: "100%",
        transform: "translate(-50%, -50%)",
      }}
    />
  );
}
