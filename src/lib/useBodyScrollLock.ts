import { useEffect, useRef, type RefObject } from "react";

/**
 * Locks background page scrolling while a modal or floating drawer is open
 * without modifying <html> overflow (which would break sticky headers).
 */
export function useBodyScrollLock(
  active: boolean,
  allowedContainerRef?: RefObject<HTMLElement | null>,
  onEscape?: () => void
) {
  const onEscapeRef = useRef(onEscape);
  onEscapeRef.current = onEscape;

  useEffect(() => {
    if (!active) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && onEscapeRef.current) {
        onEscapeRef.current();
      }
    };

    const preventBgScroll = (e: WheelEvent | TouchEvent) => {
      const target = e.target as Node | null;
      if (target && allowedContainerRef?.current?.contains(target)) {
        return;
      }
      e.preventDefault();
    };

    document.addEventListener("keydown", handleKey);
    window.addEventListener("wheel", preventBgScroll, { passive: false });
    window.addEventListener("touchmove", preventBgScroll, { passive: false });

    const prevBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKey);
      window.removeEventListener("wheel", preventBgScroll);
      window.removeEventListener("touchmove", preventBgScroll);
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [active, allowedContainerRef]);
}
