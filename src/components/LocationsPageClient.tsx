"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, Building2, CheckCircle2, MapPin } from "lucide-react";
import {
  CONTACT_INFO,
  FestiveOffer,
  PortfolioItem,
  WORK_LOCATIONS,
} from "@/data/siteData";
import SiteShell from "./SiteShell";
import PortfolioGallery from "./PortfolioGallery";
import HorizontalScrollStrip from "./HorizontalScrollStrip";

interface LocationsPageClientProps {
  festiveOffer: FestiveOffer;
  portfolio: PortfolioItem[];
  initialCity?: string;
}

export default function LocationsPageClient({
  festiveOffer,
  portfolio,
  initialCity = "all",
}: LocationsPageClientProps) {
  const [selectedCity, setSelectedCity] = useState(initialCity);

  const cities = useMemo(() => {
    const names = new Set<string>(WORK_LOCATIONS.map((l) => l.city));
    portfolio.forEach((p) => {
      if (p.city) names.add(p.city);
    });
    return Array.from(names);
  }, [portfolio]);

  return (
    <SiteShell festiveOffer={festiveOffer}>
      {(openConsultation) => (
        <>
          <section className="border-b border-navy/10 bg-navy py-10 text-ivory sm:py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
                Completed Work Footprints
              </p>
              <h1 className="font-display mt-2 text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
                Locations Where We&apos;ve Built Dream Homes
              </h1>
              <p className="mt-3 max-w-2xl text-sm text-ivory/75 sm:text-base">
                Select any city below to inspect neighborhood coverage and completed furniture & room installations by Anup Interiors.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {WORK_LOCATIONS.map((loc) => {
                  const active =
                    selectedCity.toLowerCase() === loc.city.toLowerCase();
                  return (
                    <button
                      key={loc.city}
                      type="button"
                      onClick={() =>
                        setSelectedCity(active ? "all" : loc.city)
                      }
                      className={`rounded-2xl border p-4 text-left transition ${
                        active
                          ? "border-gold bg-white/15 shadow-lg"
                          : "border-white/10 bg-white/5 hover:border-gold/50"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <MapPin className="h-4 w-4 text-gold-light" />
                        <span className="text-xs font-semibold text-gold-pale">
                          {loc.projectsCount}+ Homes
                        </span>
                      </div>
                      <h2 className="font-display mt-2 text-2xl font-semibold text-white">
                        {loc.city}
                      </h2>
                      <p className="mt-1 line-clamp-2 text-[11px] text-ivory/70">
                        {loc.areas.join(" · ")}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <HorizontalScrollStrip
                fadeFromClass="from-ivory"
                ariaLabel="Filter portfolio by city"
                className="min-w-0 sm:flex-1"
              >
                <button
                  type="button"
                  onClick={() => setSelectedCity("all")}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                    selectedCity === "all"
                      ? "bg-navy text-ivory"
                      : "border border-navy/15 bg-white text-navy/80"
                  }`}
                >
                  All Cities
                </button>
                {cities.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setSelectedCity(c)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                      selectedCity.toLowerCase() === c.toLowerCase()
                        ? "bg-navy text-ivory"
                        : "border border-navy/15 bg-white text-navy/80"
                    }`}
                  >
                    <Building2 className="h-3.5 w-3.5 text-gold" />
                    {c}
                  </button>
                ))}
              </HorizontalScrollStrip>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={CONTACT_INFO.officeMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-navy/15 bg-white px-4 py-2.5 text-xs font-semibold text-navy transition hover:border-gold hover:text-gold"
                >
                  <MapPin className="h-3.5 w-3.5 text-gold" />
                  Office Location
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => openConsultation("Full Home Interiors")}
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-gold-light"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Request Site Visit
                </button>
              </div>
            </div>

            <PortfolioGallery
              key={selectedCity}
              items={portfolio}
              initialCity={selectedCity}
              onRequestQuote={(cat) => openConsultation(cat)}
            />
          </section>
        </>
      )}
    </SiteShell>
  );
}
