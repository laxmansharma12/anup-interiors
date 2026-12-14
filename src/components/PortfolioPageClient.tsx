"use client";

import React from "react";
import Link from "next/link";
import {
  CATEGORY_FAQS,
  FestiveOffer,
  HOME_FAQS,
  PORTFOLIO_CATEGORIES,
  PortfolioItem,
} from "@/data/siteData";
import SiteShell from "./SiteShell";
import PortfolioGallery from "./PortfolioGallery";
import FaqAccordion from "./FaqAccordion";
import HorizontalScrollStrip from "./HorizontalScrollStrip";

interface PortfolioPageClientProps {
  festiveOffer: FestiveOffer;
  portfolio: PortfolioItem[];
  activeCategory?: string;
}

export default function PortfolioPageClient({
  festiveOffer,
  portfolio,
  activeCategory = "all",
}: PortfolioPageClientProps) {
  const categoryObj = PORTFOLIO_CATEGORIES.find(
    (c) => c.slug === activeCategory
  );

  const faqs =
    activeCategory !== "all" && CATEGORY_FAQS[activeCategory]?.length
      ? CATEGORY_FAQS[activeCategory]
      : HOME_FAQS;

  return (
    <SiteShell festiveOffer={festiveOffer}>
      {(openConsultation) => (
        <>
          <section className="border-b border-navy/10 bg-ivory-warm py-10 sm:py-14">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                Anup Interiors Portfolio
              </p>
              <h1 className="font-display mt-2 text-3xl font-semibold text-navy sm:text-4xl lg:text-5xl">
                {categoryObj ? categoryObj.name : "All Furniture & Room Designs"}
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-navy/70 sm:text-base">
                {categoryObj
                  ? categoryObj.subtitle
                  : "Browse bespoke modular kitchens, wardrobes, bedrooms, living rooms, dining spaces, and bathrooms crafted by Anup Interiors."}
              </p>

              {/* Category Navigation Pills */}
              <HorizontalScrollStrip
                className="mt-6"
                fadeFromClass="from-ivory-warm"
                ariaLabel="Portfolio category navigation"
              >
                <Link
                  href="/portfolio"
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                    activeCategory === "all"
                      ? "bg-navy text-ivory shadow-sm"
                      : "border border-navy/15 bg-white text-navy/80 hover:border-navy"
                  }`}
                >
                  All Categories
                </Link>
                {PORTFOLIO_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/portfolio/${cat.slug}`}
                    className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                      activeCategory === cat.slug
                        ? "bg-navy text-ivory shadow-sm"
                        : "border border-navy/15 bg-white text-navy/80 hover:border-navy"
                    }`}
                  >
                    {cat.name}
                  </Link>
                ))}
              </HorizontalScrollStrip>
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
            <PortfolioGallery
              items={portfolio}
              initialCategory={activeCategory}
              showCategoryTabs={activeCategory === "all"}
              onRequestQuote={(cat) =>
                openConsultation(cat || categoryObj?.name)
              }
            />
          </section>

          <div className="border-t border-navy/10 bg-ivory-warm">
            <FaqAccordion
              title={
                categoryObj
                  ? `FAQs on ${categoryObj.name}`
                  : "Portfolio Questions & Answers"
              }
              items={faqs}
            />
          </div>
        </>
      )}
    </SiteShell>
  );
}
