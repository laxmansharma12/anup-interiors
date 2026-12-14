"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Building2, CheckCircle2, MapPin } from "lucide-react";
import { PortfolioItem, WORK_LOCATIONS } from "@/data/siteData";
import { getOptimizedImageUrl } from "@/lib/imageUrl";
import HorizontalScrollStrip from "./HorizontalScrollStrip";

interface LocationsShowcaseProps {
  portfolio: PortfolioItem[];
  onRequestQuote: () => void;
}

export default function LocationsShowcase({
  portfolio,
  onRequestQuote,
}: LocationsShowcaseProps) {
  const [selectedCity, setSelectedCity] = useState(WORK_LOCATIONS[0].city);

  const activeLocation = useMemo(
    () =>
      WORK_LOCATIONS.find((l) => l.city === selectedCity) || WORK_LOCATIONS[0],
    [selectedCity]
  );

  const cityWorks = useMemo(
    () =>
      portfolio
        .filter((p) => p.city.toLowerCase() === selectedCity.toLowerCase())
        .slice(0, 3),
    [portfolio, selectedCity]
  );

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            Where We Work
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold text-navy sm:text-4xl lg:text-5xl">
            Locations & Completed Homes
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-navy/70">
            Explore cities and neighborhoods where Anup Interiors has delivered custom kitchens, wardrobes, and full-home interiors.
          </p>
        </div>

        <Link
          href="/locations"
          className="inline-flex items-center gap-2 self-start rounded-full border border-navy/20 bg-white px-5 py-2.5 text-xs font-semibold text-navy transition hover:border-navy sm:self-auto"
        >
          View All Locations
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* City Selector Pills */}
      <HorizontalScrollStrip
        className="mb-6 sm:mb-8"
        listClassName="gap-2.5"
        fadeFromClass="from-ivory"
        ariaLabel="City selector"
      >
        {WORK_LOCATIONS.map((loc) => {
          const active = loc.city === selectedCity;
          return (
            <button
              key={loc.city}
              type="button"
              onClick={() => setSelectedCity(loc.city)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition sm:px-5 sm:py-2.5 ${
                active
                  ? "bg-navy text-ivory shadow-md"
                  : "border border-navy/15 bg-white text-navy/80 hover:border-gold/50"
              }`}
            >
              <MapPin
                className={`h-3.5 w-3.5 ${
                  active ? "text-gold-light" : "text-gold"
                }`}
              />
              {loc.city}
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] ${
                  active ? "bg-white/15 text-ivory" : "bg-ivory text-navy/70"
                }`}
              >
                {loc.projectsCount}+
              </span>
            </button>
          );
        })}
      </HorizontalScrollStrip>

      {/* Active City Showcase Card */}
      <motion.div
        key={activeLocation.city}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="grid gap-6 rounded-3xl border border-navy/10 bg-white p-6 shadow-sm lg:grid-cols-12 lg:p-8"
      >
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-2xl">
              <img
                src={activeLocation.coverImage}
                alt={`${activeLocation.city} interior projects`}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/70 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-4 flex items-center gap-2 text-ivory">
                <Building2 className="h-4 w-4 text-gold-light" />
                <span className="text-sm font-semibold">
                  {activeLocation.projectsCount}+ Homes Delivered in{" "}
                  {activeLocation.city}
                </span>
              </div>
            </div>

            <h3 className="font-display text-3xl font-semibold text-navy">
              {activeLocation.city} Studio Coverage
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-navy/75">
              {activeLocation.highlight}
            </p>

            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                Neighborhoods Served
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {activeLocation.areas.map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center gap-1 rounded-full bg-ivory px-3 py-1 text-xs font-medium text-navy"
                  >
                    <CheckCircle2 className="h-3 w-3 text-gold" />
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onRequestQuote}
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-xs font-semibold text-white transition hover:bg-gold-light"
          >
            Book Site Visit in {activeLocation.city}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* City Portfolio Samples */}
        <div className="lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-navy/60">
              Recent Installations in {activeLocation.city}
            </h4>
            <Link
              href={`/locations?city=${encodeURIComponent(activeLocation.city)}`}
              className="text-xs font-semibold text-gold hover:underline"
            >
              See all in {activeLocation.city}
            </Link>
          </div>

          {cityWorks.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-3">
              {cityWorks.map((work) => (
                <Link
                  key={work.id}
                  href={`/portfolio/${work.category}`}
                  className="group overflow-hidden rounded-2xl border border-navy/10 bg-ivory-warm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={getOptimizedImageUrl(work.images[0], 700, 82)}
                      alt={work.title}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3.5">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-gold">
                      {work.categoryName} • {work.area}
                    </span>
                    <p className="mt-1 line-clamp-2 text-xs font-semibold text-navy">
                      {work.title}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="flex h-56 items-center justify-center rounded-2xl border border-dashed border-navy/15 bg-ivory-warm p-6 text-center">
              <p className="text-sm text-navy/65">
                On-site team available in {activeLocation.city}. Push new{" "}
                {activeLocation.city} photos from the{" "}
                <Link href="/admin" className="font-semibold text-gold underline">
                  Studio Push
                </Link>{" "}
                panel anytime.
              </p>
            </div>
          )}
        </div>
      </motion.div>
    </section>
  );
}
