import { ReactNode } from "react";
import { create } from "zustand";

interface Modal {
  show: boolean;
  title?: string;
  body: ReactNode;
  footer?: ReactNode;
}

interface ModalStore {
  modal?: Modal;
  openModal: (props: Omit<Modal, "show">) => void;
  closeModal: (reset?: boolean) => void;
}

export const useModalStore = create<ModalStore>()((set, get) => ({
  openModal: (props) => {
    set({ modal: { show: true, ...props } });
  },
  closeModal: (reset = true) => {
    let modal: Modal = { show: false, body: null };
    if (!reset) {
      modal = { ...get().modal, show: false };
    }
    set({ modal });
  },
}));
