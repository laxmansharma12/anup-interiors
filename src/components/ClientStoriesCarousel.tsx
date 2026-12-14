"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Check, ChevronLeft, ChevronRight, Quote } from "lucide-react";

export interface ClientStoryItem {
  id: string;
  clientName: string;
  homeType: string;
  location: string;
  avatar: string;
  images: string[];
  quote: string;
}

interface ClientStoriesCarouselProps {
  stories: ClientStoryItem[];
  onRequestQuote: (homeType: string) => void;
}

export default function ClientStoriesCarousel({
  stories,
  onRequestQuote,
}: ClientStoriesCarouselProps) {
  const [storySlide, setStorySlide] = useState<Record<string, number>>({});
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollState, setScrollState] = useState({
    canLeft: false,
    canRight: stories.length > 1,
    thumbWidthPct: Math.max(25, Math.round(100 / Math.max(1, stories.length))),
    thumbLeftPct: 0,
  });

  const showMobileCarousel = stories.length > 1;
  const showDesktopCarousel = stories.length > 2;

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;
    const overflow = Math.max(0, scrollWidth - clientWidth);
    const thumbWidthPct =
      overflow <= 2
        ? 100
        : Math.max(22, Math.min(85, Math.round((clientWidth / scrollWidth) * 100)));
    const ratio = overflow <= 2 ? 0 : Math.min(1, Math.max(0, scrollLeft / overflow));

    setScrollState({
      canLeft: scrollLeft > 6,
      canRight: scrollLeft < overflow - 6,
      thumbWidthPct,
      thumbLeftPct: ratio * (100 - thumbWidthPct),
    });

    const firstCard = el.firstElementChild as HTMLElement | null;
    if (firstCard && firstCard.offsetWidth > 0) {
      const idx = Math.round(scrollLeft / (firstCard.offsetWidth + 24));
      setActiveIndex(Math.min(stories.length - 1, Math.max(0, idx)));
    }
  }, [stories.length]);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState]);

  const scrollToIndex = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const targetCard = el.children[index] as HTMLElement | undefined;
    if (!targetCard) return;
    el.scrollTo({
      left: targetCard.offsetLeft - el.offsetLeft,
      behavior: "smooth",
    });
  };

  const stepCarousel = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const stepPx = firstCard ? firstCard.offsetWidth + 24 : el.clientWidth;
    el.scrollBy({ left: dir * stepPx, behavior: "smooth" });
  };

  const trackLayoutClass = showDesktopCarousel
    ? "flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 scroll-smooth no-scrollbar"
    : showMobileCarousel
      ? "flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 scroll-smooth no-scrollbar lg:grid lg:grid-cols-2 lg:gap-8 lg:overflow-visible lg:pb-0"
      : "grid gap-8 lg:grid-cols-2";

  const cardWidthClass = showDesktopCarousel
    ? "w-[88%] shrink-0 snap-start sm:w-[72%] lg:w-[calc(50%-0.75rem)]"
    : showMobileCarousel
      ? "w-[88%] shrink-0 snap-start sm:w-[72%] lg:w-auto"
      : "";

  const controlsVisibilityClass = showDesktopCarousel
    ? "flex"
    : showMobileCarousel
      ? "flex lg:hidden"
      : "hidden";

  return (
    <div>
      <div
        ref={trackRef}
        onScroll={updateScrollState}
        className={trackLayoutClass}
      >
        {stories.map((story) => {
          const currentIdx = storySlide[story.id] || 0;
          return (
            <div
              key={story.id}
              className={`overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-sm ${cardWidthClass}`}
            >
              <div className="relative aspect-[16/10] bg-navy-dark">
                <img
                  src={story.images[currentIdx]}
                  alt={`${story.clientName} residence`}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  aria-label="Previous project photo"
                  onClick={() =>
                    setStorySlide((prev) => ({
                      ...prev,
                      [story.id]:
                        (currentIdx - 1 + story.images.length) %
                        story.images.length,
                    }))
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/85 p-2 text-navy shadow-md hover:bg-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next project photo"
                  onClick={() =>
                    setStorySlide((prev) => ({
                      ...prev,
                      [story.id]: (currentIdx + 1) % story.images.length,
                    }))
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/85 p-2 text-navy shadow-md hover:bg-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <div className="p-5 sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <img
                      src={story.avatar}
                      alt={story.clientName}
                      className="h-12 w-12 rounded-full object-cover ring-2 ring-gold/40 sm:h-14 sm:w-14"
                    />
                    <div>
                      <h3 className="text-base font-semibold text-navy">
                        {story.clientName}
                      </h3>
                      <p className="text-xs text-navy/65">
                        {story.homeType} • {story.location}
                      </p>
                    </div>
                  </div>
                  <Quote className="h-7 w-7 shrink-0 text-gold/35" />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-navy/75">
                  &ldquo;{story.quote}&rdquo;
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-navy/10 pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                    <Check className="h-3.5 w-3.5" />
                    Verified Handover
                  </span>
                  <button
                    type="button"
                    onClick={() => onRequestQuote(story.homeType)}
                    className="text-xs font-semibold text-gold hover:underline"
                  >
                    Request Similar Quote →
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Carousel Controls + Horizontal Scroll Indicator */}
      <div
        className={`mt-5 flex-col items-center gap-3 ${controlsVisibilityClass}`}
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => stepCarousel(-1)}
            disabled={!scrollState.canLeft}
            aria-label="Previous customer review"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-navy/15 bg-white text-navy shadow-sm transition hover:border-gold hover:text-gold disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-1.5">
            {stories.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`View review ${idx + 1}`}
                onClick={() => scrollToIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  activeIndex === idx
                    ? "w-6 bg-gold"
                    : "w-2 bg-navy/20 hover:bg-navy/40"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => stepCarousel(1)}
            disabled={!scrollState.canRight}
            aria-label="Next customer review"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-navy/15 bg-white text-navy shadow-sm transition hover:border-gold hover:text-gold disabled:opacity-35"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Beautiful Horizontal Scroll Progress Bar */}
        <div
          aria-hidden="true"
          className="relative h-1.5 w-40 overflow-hidden rounded-full bg-navy/10"
        >
          <div
            className="absolute inset-y-0 rounded-full bg-gradient-to-r from-gold via-gold-light to-gold shadow-[0_0_8px_rgba(196,157,82,0.55)] transition-[left,width] duration-150 ease-out"
            style={{
              width: `${scrollState.thumbWidthPct}%`,
              left: `${scrollState.thumbLeftPct}%`,
            }}
          />
        </div>
      </div>
    </div>
  );
}
