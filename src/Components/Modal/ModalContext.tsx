import { createContext } from "react";

export interface ModalContext {
  close: () => void;
  isOpen: boolean;
}

export const ModalContext = createContext<ModalContext | null>(null);
