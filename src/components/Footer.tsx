"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { PORTFOLIO_CATEGORIES, WORK_LOCATIONS } from "@/data/siteData";

interface FooterProps {
  onOpenConsultation: () => void;
}

export default function Footer({ onOpenConsultation }: FooterProps) {
  return (
    <footer className="relative overflow-hidden bg-navy-dark text-ivory">
      <div className="mx-auto max-w-7xl px-4 pb-24 pt-10 sm:px-6 sm:py-16 lg:px-8">
        {/* Top CTA Bar */}
        <div className="mb-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-gold/25 bg-navy/85 p-5 shadow-lg sm:mb-14 sm:flex-row sm:items-center sm:gap-6 sm:rounded-3xl sm:p-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light sm:text-xs">
              Design · Build · Furnish
            </p>
            <h2 className="font-display mt-1.5 text-2xl font-semibold text-white sm:mt-2 sm:text-4xl">
              Ready to transform your home?
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-ivory/75 sm:mt-1.5 sm:text-sm">
              Get a free 3D design walkthrough and transparent estimate from Anup Interiors.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenConsultation}
            className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 text-xs font-semibold text-white shadow-lg transition hover:bg-gold-light sm:w-auto sm:px-6 sm:text-sm"
          >
            Book Free Consultation
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        {/* Responsive Footer Grid: 2-col compact on mobile, 4-col on desktop */}
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 md:gap-10 lg:grid-cols-4">
          {/* Brand Column (full width on mobile/tablet) */}
          <div className="col-span-2 border-b border-white/10 pb-6 lg:col-span-1 lg:border-b-0 lg:pb-0">
            <div className="inline-block rounded-xl bg-[#F4F2ED] px-3 py-2 sm:rounded-2xl sm:p-3">
              <img
                src="/images/anup-logo-and-name-no-tagline.png"
                alt="Anup Interiors"
                className="h-9 w-auto object-contain mix-blend-multiply sm:h-12"
              />
            </div>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-ivory/70 sm:mt-4 sm:text-sm">
              Architectural interiors, modular kitchens, custom wardrobes, and bespoke furniture crafted with lasting finishes.
            </p>
          </div>

          {/* Furniture Portfolio Links */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-light sm:text-xs sm:tracking-[0.2em]">
              Portfolio
            </h3>
            <ul className="mt-3 space-y-1.5 text-xs text-ivory/80 sm:mt-4 sm:space-y-2.5 sm:text-sm">
              {PORTFOLIO_CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/portfolio/${cat.slug}`}
                    className="inline-block py-1 transition hover:text-gold-light sm:py-0"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Links */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-light sm:text-xs sm:tracking-[0.2em]">
              Studio
            </h3>
            <ul className="mt-3 space-y-1.5 text-xs text-ivory/80 sm:mt-4 sm:space-y-2.5 sm:text-sm">
              <li>
                <Link
                  href="/"
                  className="inline-block py-1 transition hover:text-gold-light sm:py-0"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="inline-block py-1 transition hover:text-gold-light sm:py-0"
                >
                  Explore All Work
                </Link>
              </li>
              <li>
                <Link
                  href="/locations"
                  className="inline-block py-1 transition hover:text-gold-light sm:py-0"
                >
                  Completed Locations
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="inline-block py-1 transition hover:text-gold-light sm:py-0"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="inline-block py-1 transition hover:text-gold-light sm:py-0"
                >
                  Studio Push
                </Link>
              </li>
            </ul>
          </div>

          {/* Work Locations: pill chips on mobile, clean list on desktop */}
          <div className="col-span-2 lg:col-span-1">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-light sm:text-xs sm:tracking-[0.2em]">
              Locations We Serve
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2 text-xs text-ivory/85 lg:mt-4 lg:block lg:space-y-2.5 lg:text-sm">
              {WORK_LOCATIONS.map((loc) => (
                <li key={loc.city}>
                  <Link
                    href={`/locations?city=${encodeURIComponent(loc.city)}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 transition hover:border-gold-light hover:text-gold-light lg:border-0 lg:bg-transparent lg:p-0"
                  >
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-light" />
                    <span>
                      {loc.city}{" "}
                      <span className="text-ivory/60 lg:text-ivory/80">
                        ({loc.projectsCount}+)
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-5 text-center text-[11px] text-ivory/55 sm:mt-12 sm:flex-row sm:gap-4 sm:pt-6 sm:text-xs">
          <p>© {new Date().getFullYear()} Anup Interiors. All rights reserved.</p>
          <p>Design · Build · Furnish</p>
        </div>
      </div>
    </footer>
  );
}
