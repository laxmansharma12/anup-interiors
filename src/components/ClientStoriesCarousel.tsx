"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Check, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import type { ClientStory } from "@/data/siteData";
import { getOptimizedImageUrl } from "@/lib/imageUrl";

interface ClientStoriesCarouselProps {
  stories: ClientStory[];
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
  });

  const showMobileCarousel = stories.length > 1;
  const showDesktopCarousel = stories.length > 2;

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;
    const overflow = Math.max(0, scrollWidth - clientWidth);

    setScrollState({
      canLeft: scrollLeft > 6,
      canRight: scrollLeft < overflow - 6,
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
          const currentIdx = Math.min(
            storySlide[story.id] || 0,
            Math.max(0, story.images.length - 1)
          );
          const heroImg = story.images[currentIdx] || story.images[0] || "";
          return (
            <div
              key={story.id}
              className={`overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-sm ${cardWidthClass}`}
            >
              <div className="relative flex h-[320px] items-center justify-center bg-navy-dark sm:h-[360px]">
                {heroImg && (
                  <img
                    src={getOptimizedImageUrl(heroImg, 1200, 85)}
                    alt={`${story.clientName} residence`}
                    className="h-full w-full object-contain"
                  />
                )}
                {story.images.length > 1 && (
                  <>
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
                  </>
                )}
              </div>

              <div className="p-5 sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <img
                      src={getOptimizedImageUrl(
                        story.avatar || "/images/anup-logo-icon-only.png",
                        300,
                        85
                      )}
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
      </div>
    </div>
  );
}
