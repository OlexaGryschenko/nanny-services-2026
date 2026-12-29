import { useEffect, useRef } from 'react';

export const useEscapeKey = (handler, isActive = true, capture = false) => {
  const handlerRef = useRef(handler);

  useEffect(() => {
    handlerRef.current = handler;
  }, [handler]);

  useEffect(() => {
    if (!isActive) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        handlerRef.current(event);
      }
    };

    document.addEventListener('keydown', handleKeyDown, capture);
    return () =>
      document.removeEventListener('keydown', handleKeyDown, capture);
  }, [isActive, capture]);
};
