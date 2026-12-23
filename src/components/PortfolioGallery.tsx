"use client";

import React, { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Images,
  MapPin,
  Sparkles,
  X,
} from "lucide-react";
import {
  PORTFOLIO_CATEGORIES,
  PortfolioItem,
} from "@/data/siteData";
import { getOptimizedImageUrl } from "@/lib/imageUrl";
import { useBodyScrollLock } from "@/lib/useBodyScrollLock";
import HorizontalScrollStrip from "./HorizontalScrollStrip";

interface PortfolioGalleryProps {
  items: PortfolioItem[];
  initialCategory?: string;
  initialCity?: string;
  showCategoryTabs?: boolean;
  onRequestQuote: (categoryName?: string) => void;
  limit?: number;
}

export default function PortfolioGallery({
  items,
  initialCategory = "all",
  initialCity = "all",
  showCategoryTabs = true,
  onRequestQuote,
  limit,
}: PortfolioGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedCity, setSelectedCity] = useState(initialCity);
  const [activeItem, setActiveItem] = useState<PortfolioItem | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);
  const lightboxRef = useRef<HTMLDivElement>(null);

  useBodyScrollLock(Boolean(activeItem), lightboxRef, () =>
    setActiveItem(null)
  );

  const cities = useMemo(() => {
    const set = new Set(items.map((item) => item.city).filter(Boolean));
    return ["all", ...Array.from(set)];
  }, [items]);

  const filtered = useMemo(() => {
    let list = items;
    if (selectedCategory !== "all") {
      list = list.filter((i) => i.category === selectedCategory);
    }
    if (selectedCity !== "all") {
      list = list.filter(
        (i) => i.city.toLowerCase() === selectedCity.toLowerCase()
      );
    }
    return limit ? list.slice(0, limit) : list;
  }, [items, selectedCategory, selectedCity, limit]);

  const openModal = (item: PortfolioItem) => {
    setActiveItem(item);
    setSlideIdx(0);
  };

  return (
    <div>
      {/* Filter Controls */}
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {showCategoryTabs && (
          <HorizontalScrollStrip
            fadeFromClass="from-ivory-warm"
            ariaLabel="Furniture category filters"
            className="min-w-0 lg:flex-1"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`relative shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                selectedCategory === "all"
                  ? "bg-navy text-ivory shadow-sm"
                  : "border border-navy/15 bg-white text-navy/75 hover:border-navy/35"
              }`}
            >
              All Furniture
            </button>
            {PORTFOLIO_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`relative shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                    active
                      ? "bg-navy text-ivory shadow-sm"
                      : "border border-navy/15 bg-white text-navy/75 hover:border-navy/35"
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </HorizontalScrollStrip>
        )}

        <div className="flex items-center gap-2 self-start lg:self-auto">
          <MapPin className="h-4 w-4 text-gold" />
          <select
            aria-label="Filter by work location"
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="rounded-full border border-navy/15 bg-white px-4 py-2 text-xs font-semibold text-navy outline-none focus:border-gold"
          >
            {cities.map((c) => (
              <option key={c} value={c}>
                {c === "all" ? "All Work Locations" : c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Portfolio Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-navy/10 bg-white p-12 text-center">
          <p className="font-display text-2xl font-semibold text-navy">
            No designs match this filter yet
          </p>
          <p className="mt-1 text-sm text-navy/65">
            Try switching the furniture category or location filter.
          </p>
        </div>
      ) : (
        <motion.div
          layout
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((item) => (
            <motion.article
              layout
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3 }}
              onClick={() => openModal(item)}
              className="group cursor-pointer overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-ivory">
                <img
                  src={getOptimizedImageUrl(item.images[0], 900, 82)}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/70 via-transparent to-transparent opacity-80" />

                {/* Category + Photo Count Badges */}
                <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
                  <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-navy backdrop-blur-sm">
                    {item.categoryName}
                  </span>
                </div>
                {item.images.length > 1 && (
                  <div className="absolute right-3.5 top-3.5 flex items-center gap-1 rounded-full bg-navy/80 px-2.5 py-1 text-[11px] font-medium text-ivory backdrop-blur-sm">
                    <Images className="h-3 w-3 text-gold-light" />
                    {item.images.length}
                  </div>
                )}

                <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between text-xs text-ivory/95">
                  <span className="inline-flex items-center gap-1 font-medium">
                    <MapPin className="h-3.5 w-3.5 text-gold-light" />
                    {item.area ? `${item.area}, ${item.city}` : item.city}
                  </span>
                  <span className="rounded-full bg-gold/90 px-2.5 py-0.5 text-[10px] font-semibold text-white">
                    View Details
                  </span>
                </div>
              </div>

              <div className="p-5">
                <h3 className="line-clamp-2 text-base font-semibold text-navy group-hover:text-gold">
                  {item.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-navy/70">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      )}

      {/* Lightbox Carousel Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy-dark/80 p-2 backdrop-blur-sm sm:p-4"
            onClick={() => setActiveItem(null)}
          >
            <motion.div
              ref={lightboxRef}
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid max-h-[90dvh] w-full max-w-5xl overflow-y-auto overscroll-contain rounded-3xl border border-white/10 bg-ivory-warm shadow-2xl lg:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label="Close design preview"
                className="absolute right-3 top-3 z-20 rounded-full bg-white/95 p-2.5 text-navy shadow-md hover:bg-white sm:right-4 sm:top-4 sm:p-2"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Image Slider */}
              <div className="relative flex items-center justify-center bg-navy-dark lg:col-span-7">
                <div className="relative flex h-[54dvh] min-h-[340px] max-h-[520px] w-full items-center justify-center sm:h-[440px] lg:h-full lg:max-h-[82dvh] lg:min-h-[460px]">
                  <img
                    src={getOptimizedImageUrl(
                      activeItem.images[slideIdx] || activeItem.images[0],
                      1600,
                      88
                    )}
                    alt={`${activeItem.title} view ${slideIdx + 1}`}
                    className="h-full w-full object-contain"
                  />
                  {activeItem.images.length > 1 && (
                    <>
                      <button
                        type="button"
                        aria-label="Previous image"
                        onClick={() =>
                          setSlideIdx(
                            (slideIdx - 1 + activeItem.images.length) %
                              activeItem.images.length
                          )
                        }
                        className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/85 p-2 text-navy shadow-md hover:bg-white"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next image"
                        onClick={() =>
                          setSlideIdx((slideIdx + 1) % activeItem.images.length)
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/85 p-2 text-navy shadow-md hover:bg-white"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-navy/70 px-3 py-1.5 backdrop-blur-sm">
                        {activeItem.images.map((_, i) => (
                          <button
                            key={i}
                            type="button"
                            aria-label={`Slide ${i + 1}`}
                            onClick={() => setSlideIdx(i)}
                            className={`h-2 rounded-full transition-all ${
                              slideIdx === i ? "w-5 bg-gold-light" : "w-2 bg-white/60"
                            }`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Details Panel */}
              <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-gold/15 px-3 py-1 text-[11px] font-semibold text-gold">
                      {activeItem.categoryName}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-navy/5 px-3 py-1 text-[11px] font-medium text-navy/80">
                      <MapPin className="h-3 w-3 text-gold" />
                      {activeItem.area
                        ? `${activeItem.area}, ${activeItem.city}`
                        : activeItem.city}
                    </span>
                  </div>

                  <h3 className="font-display mt-3 text-2xl font-semibold text-navy sm:text-3xl">
                    {activeItem.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy/75">
                    {activeItem.description}
                  </p>

                  {activeItem.features.length > 0 && (
                    <div className="mt-5">
                      <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                        Key Specifications
                      </h4>
                      <ul className="mt-2.5 space-y-2">
                        {activeItem.features.map((feat, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs leading-relaxed text-navy/80"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-6 border-t border-navy/10 pt-5">
                  <button
                    type="button"
                    onClick={() => {
                      const catName = activeItem.categoryName;
                      setActiveItem(null);
                      onRequestQuote(catName);
                    }}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-ivory shadow-md transition hover:bg-navy-light"
                  >
                    <Sparkles className="h-4 w-4 text-gold-light" />
                    Get Quote for Similar Design
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
