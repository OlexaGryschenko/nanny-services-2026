import { useEffect } from 'react';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

const isVisible = (el) => {
  const style = window.getComputedStyle(el);
  return (
    style.display !== 'none' &&
    style.visibility !== 'hidden' &&
    el.getClientRects().length > 0
  );
};

export const useFocusTrap = (ref, isOpen) => {
  useEffect(() => {
    if (!isOpen) return;

    const previousActiveElement = document.activeElement;
    const dialogEl = ref.current;

    const getFocusable = () =>
      dialogEl
        ? [...dialogEl.querySelectorAll(FOCUSABLE_SELECTOR)].filter(isVisible)
        : [];

    const focusables = getFocusable();
    if (dialogEl && !dialogEl.contains(document.activeElement)) {
      (focusables[0] ?? dialogEl).focus();
    }

    const handleTabKey = (e) => {
      if (e.key !== 'Tab' || !dialogEl) return;

      const elements = getFocusable();
      if (elements.length === 0) {
        e.preventDefault();
        dialogEl.focus();
        return;
      }

      const first = elements[0];
      const last = elements[elements.length - 1];

      if (!dialogEl.contains(document.activeElement)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
        return;
      }

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleTabKey);

    return () => {
      document.removeEventListener('keydown', handleTabKey);
      if (
        previousActiveElement?.isConnected &&
        typeof previousActiveElement.focus === 'function'
      ) {
        previousActiveElement.focus();
      }
    };
  }, [ref, isOpen]);
};