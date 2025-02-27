import toast from "react-hot-toast";

type ToastHandler = (message: string) => void;
type LoaderHandler = (message: string) => string;

interface ToastHandlers {
  showSuccess: ToastHandler;
  showError: ToastHandler;
  showLoading: LoaderHandler;
  dismissToast: (id: string) => void;
}

const useToast = (): ToastHandlers => {
  const showSuccess: ToastHandler = (message) => {
    toast.success(message, {
      style: { borderLeft: `4px solid #1976D2` },
    });
  };

  const showError: ToastHandler = (message) => {
    toast.error(message, {
      style: { borderLeft: `4px solid #ff4444` },
    });
  };

  const showLoading: LoaderHandler = (message) => {
    return toast.loading(message);
  };

  const dismissToast = (id: string) => {
    toast.dismiss(id);
  };

  return { showSuccess, showError, showLoading, dismissToast };
};

export default useToast;
