import React, {
  useState,
  type PropsWithChildren,
  type ReactElement,
} from "react";
import classes from "./Modal.module.scss";
import { ModalContext } from "./ModalContext";
interface ModalProps {
  trigger: ({ onClick }: { onClick: () => void }) => ReactElement;
}

export default function Modal({
  trigger,
  children,
}: PropsWithChildren<ModalProps>) {
  const [open, setOpen] = useState(false);
  return (
    <>
      {trigger({ onClick: () => setOpen(true) })}
      {open && (
        <>
          <div className={classes.darken} onClick={() => setOpen(false)} />
          <ModalContext value={{ isOpen: open, close: () => setOpen(false) }}>
            <div className={classes.modal}>{children}</div>
          </ModalContext>
        </>
      )}
    </>
  );
}
