import { toast as sonnerToast } from "sonner";

export const showSuccess = (message: string) => {
  sonnerToast.success(message, {
    style: {
      background: "#0f172a",
      color: "#38bdf8",
      border: "1px solid #334155",
      fontSize: "13px",
    },
  });
};

export const showError = (message: string) => {
  sonnerToast.error(message, {
    style: {
      background: "#0f172a",
      color: "#f87171",
      border: "1px solid #334155",
      fontSize: "13px",
    },
  });
};
