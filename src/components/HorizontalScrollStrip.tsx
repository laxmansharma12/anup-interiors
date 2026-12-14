"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface HorizontalScrollStripProps {
  children: React.ReactNode;
  className?: string;
  /** CSS class for the inner scrollable flex row */
  listClassName?: string;
  /** Gradient "from-*" class matching the parent background for edge fades */
  fadeFromClass?: string;
  /** Color theme for the scroll indicator track */
  variant?: "light" | "dark";
  /** Wrap pills naturally from sm breakpoint upwards (default: true) */
  wrapFromSm?: boolean;
  /** Aria label for the scrollable tab/pill region */
  ariaLabel?: string;
}

export default function HorizontalScrollStrip({
  children,
  className = "",
  listClassName = "",
  fadeFromClass = "from-ivory",
  variant = "light",
  wrapFromSm = true,
  ariaLabel,
}: HorizontalScrollStripProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [metrics, setMetrics] = useState({
    isScrollable: false,
    canLeft: false,
    canRight: false,
    thumbWidthPct: 40,
    thumbLeftPct: 0,
  });

  const updateMetrics = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;
    const overflow = scrollWidth - clientWidth;

    if (overflow <= 2) {
      setMetrics({
        isScrollable: false,
        canLeft: false,
        canRight: false,
        thumbWidthPct: 100,
        thumbLeftPct: 0,
      });
      return;
    }

    const thumbWidthPct = Math.max(
      20,
      Math.min(85, Math.round((clientWidth / scrollWidth) * 100))
    );
    const ratio = Math.min(1, Math.max(0, scrollLeft / overflow));
    const thumbLeftPct = ratio * (100 - thumbWidthPct);

    setMetrics({
      isScrollable: true,
      canLeft: scrollLeft > 4,
      canRight: scrollLeft < overflow - 4,
      thumbWidthPct,
      thumbLeftPct,
    });
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    updateMetrics();
    const ro = new ResizeObserver(updateMetrics);
    ro.observe(el);
    window.addEventListener("resize", updateMetrics);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateMetrics);
    };
  }, [updateMetrics]);

  const scrollByStep = (dir: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({
      left: dir * Math.max(160, Math.round(el.clientWidth * 0.65)),
      behavior: "smooth",
    });
  };

  const trackBg = variant === "dark" ? "bg-white/15" : "bg-navy/10";
  const btnClasses =
    variant === "dark"
      ? "border-white/20 bg-white/10 text-ivory hover:border-gold-light hover:text-gold-light"
      : "border-navy/15 bg-white text-navy/70 hover:border-gold hover:text-gold";

  return (
    <div className={`relative ${className}`}>
      <div className="relative">
        {/* Left Edge Fade */}
        {metrics.isScrollable && metrics.canLeft && (
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r ${fadeFromClass} to-transparent`}
          />
        )}

        {/* Right Edge Fade */}
        {metrics.isScrollable && metrics.canRight && (
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l ${fadeFromClass} to-transparent`}
          />
        )}

        <div
          ref={scrollRef}
          onScroll={updateMetrics}
          aria-label={ariaLabel}
          className={`flex flex-nowrap gap-2 overflow-x-auto scroll-smooth no-scrollbar ${
            wrapFromSm ? "sm:flex-wrap sm:overflow-visible" : ""
          } ${listClassName}`}
        >
          {children}
        </div>
      </div>

      {/* Beautiful Architectural Horizontal Scroll Indicator */}
      {metrics.isScrollable && (
        <div className="mt-2.5 flex items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => scrollByStep(-1)}
            disabled={!metrics.canLeft}
            aria-label="Scroll tabs left"
            className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border shadow-sm transition disabled:opacity-30 ${btnClasses}`}
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>

          <div
            aria-hidden="true"
            className={`relative h-1.5 w-32 overflow-hidden rounded-full sm:w-44 ${trackBg}`}
          >
            <div
              className="absolute inset-y-0 rounded-full bg-gradient-to-r from-gold via-gold-light to-gold shadow-[0_0_8px_rgba(196,157,82,0.55)] transition-[left,width] duration-150 ease-out"
              style={{
                width: `${metrics.thumbWidthPct}%`,
                left: `${metrics.thumbLeftPct}%`,
              }}
            />
          </div>

          <button
            type="button"
            onClick={() => scrollByStep(1)}
            disabled={!metrics.canRight}
            aria-label="Scroll tabs right"
            className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border shadow-sm transition disabled:opacity-30 ${btnClasses}`}
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
