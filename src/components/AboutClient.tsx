"use client";

import React from "react";
import { Award, Compass, Hammer, Sofa } from "lucide-react";
import type { FestiveOffer } from "@/data/siteData";
import SiteShell from "./SiteShell";
import ContactSection from "./ContactSection";

export default function AboutClient({
  festiveOffer,
}: {
  festiveOffer: FestiveOffer;
}) {
  return (
    <SiteShell festiveOffer={festiveOffer}>
      {(openConsultation) => (
        <>
        <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid items-center gap-8 rounded-3xl border border-navy/10 bg-white p-6 shadow-sm sm:gap-10 md:grid-cols-12 md:p-12">
            <div className="md:col-span-5">
              <div className="flex aspect-square items-center justify-center rounded-3xl bg-[#F4F2ED] p-6 sm:p-8">
                <img
                  src="/images/anup-logo.jpg"
                  alt="Anup Interiors — Design · Build · Furnish"
                  className="w-full max-w-[220px] object-contain sm:max-w-[280px]"
                />
              </div>
            </div>

            <div className="md:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                About Our Studio
              </p>
              <h1 className="font-display mt-2 text-3xl font-semibold text-navy sm:text-4xl lg:text-5xl">
                Anup Interiors
              </h1>
              <p className="mt-1 text-sm font-medium tracking-[0.2em] text-gold uppercase">
                Design · Build · Furnish
              </p>

              <p className="mt-5 text-sm leading-relaxed text-navy/75 sm:text-base">
                Anup Interiors transforms apartments, villas, and commercial spaces into functional, timeless homes. Every project combines architectural spatial planning, factory-precision modular joinery, and thoughtful material palettes—backed by end-to-end site supervision.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl bg-ivory p-4">
                  <Compass className="h-5 w-5 text-gold" />
                  <h2 className="mt-2 text-sm font-semibold text-navy">
                    Design
                  </h2>
                  <p className="mt-1 text-xs text-navy/70">
                    Tailored 3D layouts & finish curation.
                  </p>
                </div>
                <div className="rounded-2xl bg-ivory p-4">
                  <Hammer className="h-5 w-5 text-gold" />
                  <h2 className="mt-2 text-sm font-semibold text-navy">
                    Build
                  </h2>
                  <p className="mt-1 text-xs text-navy/70">
                    Factory cabinetry & turnkey execution.
                  </p>
                </div>
                <div className="rounded-2xl bg-ivory p-4">
                  <Sofa className="h-5 w-5 text-gold" />
                  <h2 className="mt-2 text-sm font-semibold text-navy">
                    Furnish
                  </h2>
                  <p className="mt-1 text-xs text-navy/70">
                    Bespoke furniture & final styling.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => openConsultation("Full Home Interiors")}
                  className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-ivory transition hover:bg-navy-light"
                >
                  <Award className="h-4 w-4 text-gold-light" />
                  Schedule a Free Consultation
                </button>
              </div>
            </div>
          </div>
        </section>

        <div className="border-t border-navy/10 bg-ivory-warm">
          <ContactSection
            eyebrow="Connect With Anup Interiors"
            title="Visit, Call, or Message Us"
            subtitle="Have a floor plan ready or want to discuss modular kitchens and full-home interiors? Reach us directly on any channel below."
          />
        </div>
        </>
      )}
    </SiteShell>
  );
}
