import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import css from "./Modal.module.css";
import { FiX } from "react-icons/fi";

export const Modal = ({
  isOpen,
  onClose,
  children,
  ariaLabel = "Modal window",
}) => {
  const startedOnBackdropRef = useRef(false);

  useEscapeKey(onClose, isOpen);

  const modalRef = useRef(null);
  useFocusTrap(modalRef, isOpen);

  useFocusTrap(modalRef, isOpen);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleBackdropMouseDown = (event) => {
    startedOnBackdropRef.current = event.target === event.currentTarget;
  };

  const handleBackdropClick = (event) => {
    const shouldClose =
      startedOnBackdropRef.current && event.target === event.currentTarget;
    startedOnBackdropRef.current = false;

    if (shouldClose) {
      onClose();
    }
  };

  return createPortal(
    <div
      className={css.backdrop}
      onMouseDown={handleBackdropMouseDown}
      onClick={handleBackdropClick}
    >
      <div
        ref={modalRef}
        tabIndex={-1}
        className={css.modal}
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
      >
        <button
          type="button"
          className={css.closeBtn}
          onClick={onClose}
          aria-label="Close modal"
        >
          <FiX size={32} aria-hidden="true" />
        </button>
        {children}
      </div>
    </div>,
    document.body,
  );
};
