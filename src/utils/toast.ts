import toast from "react-hot-toast";

interface ApiError {
  response?: {
    data?: {
      message?: string;
    };
  };
}

export const apiErrorToast = (error: ApiError): void => {
  const message = error.response?.data?.message || "Error de conexión";
  toast.error(`API Error: ${message}`);
};

export const formSuccessToast = (): void => {
  toast.success("Formulario guardado exitosamente", {
    icon: "✅",
    style: { borderLeft: `4px solid #1976D2` },
  });
};
