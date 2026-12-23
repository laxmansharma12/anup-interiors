"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  Award,
  Clock,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  ClientStory,
  FestiveOffer,
  HOME_FAQS,
  PORTFOLIO_CATEGORIES,
  PortfolioItem,
  SERVICES_OFFERED,
} from "@/data/siteData";
import SiteShell from "./SiteShell";
import HeroStudioWrapper from "./three/HeroStudioWrapper";
import PortfolioGallery from "./PortfolioGallery";
import LocationsShowcase from "./LocationsShowcase";
import FaqAccordion from "./FaqAccordion";
import ContactSection from "./ContactSection";
import ClientStoriesCarousel from "./ClientStoriesCarousel";

interface HomeClientProps {
  festiveOffer: FestiveOffer;
  portfolio: PortfolioItem[];
  clientStories: ClientStory[];
}

const PILLARS = [
  {
    icon: Layers,
    title: "Personalised 3D Designs",
    desc: "Tailored layouts visualized in 3D before production begins.",
  },
  {
    icon: Sparkles,
    title: "20% Extra Smart Storage",
    desc: "Magic corners, pantry pull-outs, and floor-to-ceiling wardrobes.",
  },
  {
    icon: ShieldCheck,
    title: "10-Year Structural Warranty",
    desc: "BWP marine ply, HDHMR boards, and soft-close European hardware.",
  },
  {
    icon: Clock,
    title: "45-Day Move-In Promise",
    desc: "Factory-finished modules installed on schedule with zero chaos.",
  },
];

export default function HomeClient({
  festiveOffer,
  portfolio,
  clientStories,
}: HomeClientProps) {

  return (
    <SiteShell festiveOffer={festiveOffer}>
      {(openConsultation) => (
        <>
          {/* HERO SECTION */}
          <section className="bg-arch-grid relative overflow-hidden border-b border-navy/10">
            <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-8 sm:gap-10 sm:px-6 sm:py-16 lg:grid-cols-12 lg:px-8 lg:py-20">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
                className="lg:col-span-6"
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white/80 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold shadow-sm sm:px-4 sm:py-1.5 sm:text-xs sm:tracking-[0.2em]">
                  <Award className="h-3.5 w-3.5" />
                  Design · Build · Furnish
                </span>

                <h1 className="font-display mt-4 text-4xl font-semibold leading-[1.06] text-navy sm:mt-5 sm:text-5xl lg:text-6xl">
                  Architectural Interiors Crafted for{" "}
                  <span className="italic text-gold">Modern Living</span>
                </h1>

                <p className="mt-4 max-w-xl text-sm leading-relaxed text-navy/75 sm:mt-5 sm:text-lg">
                  From precision modular kitchens and custom wardrobes to complete turnkey residences—explore real work by{" "}
                  <strong className="font-semibold text-navy">Anup Interiors</strong>{" "}
                  across India.
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                  <button
                    type="button"
                    onClick={() => openConsultation("Full Home Interiors")}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-semibold text-ivory shadow-lg transition hover:bg-navy-light sm:w-auto"
                  >
                    Get Free Estimate
                    <ArrowRight className="h-4 w-4 text-gold-light" />
                  </button>

                  <Link
                    href="/portfolio"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-navy/20 bg-white px-7 py-3.5 text-sm font-semibold text-navy transition hover:border-navy sm:w-auto"
                  >
                    Explore Furniture Portfolio
                  </Link>
                </div>

                {/* Quick Stats */}
                <div className="mt-8 grid grid-cols-3 gap-3 border-t border-navy/10 pt-5 sm:mt-10 sm:gap-4 sm:pt-6">
                  <div>
                    <p className="font-display text-2xl font-semibold text-navy sm:text-3xl">
                      100+
                    </p>
                    <p className="text-[11px] text-navy/65 sm:text-xs">Homes Delivered</p>
                  </div>
                  <div>
                    <p className="font-display text-2xl font-semibold text-navy sm:text-3xl">
                      {PORTFOLIO_CATEGORIES.length}
                    </p>
                    <p className="text-[11px] text-navy/65 sm:text-xs">Furniture Lines</p>
                  </div>
                  <div>
                    <p className="font-display text-2xl font-semibold text-navy sm:text-3xl">
                      5 Cities
                    </p>
                    <p className="text-[11px] text-navy/65 sm:text-xs">Active Execution</p>
                  </div>
                </div>
              </motion.div>

              {/* 3D Interactive WebGL Studio */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.1 }}
                className="lg:col-span-6"
              >
                <HeroStudioWrapper />
              </motion.div>
            </div>
          </section>

          {/* SERVICES / FURNITURE CATEGORIES */}
          <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
            <div className="mb-8 flex flex-col justify-between gap-3 sm:mb-10 sm:flex-row sm:items-end sm:gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                  Portfolio by Furniture & Space
                </p>
                <h2 className="font-display mt-2 text-3xl font-semibold text-navy sm:text-4xl lg:text-5xl">
                  What We Craft for Your Home
                </h2>
              </div>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold hover:underline"
              >
                Browse All Categories
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES_OFFERED.map((svc, idx) => (
                <motion.div
                  key={svc.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                >
                  <Link
                    href={`/portfolio/${svc.categorySlug}`}
                    className="group block overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img
                        src={svc.image}
                        alt={svc.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/65 via-transparent to-transparent" />
                      <span className="absolute bottom-3 left-4 inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-navy">
                        Explore Designs
                        <ArrowRight className="h-3 w-3 text-gold" />
                      </span>
                    </div>
                    <div className="p-6">
                      <h3 className="font-display text-2xl font-semibold text-navy group-hover:text-gold">
                        {svc.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-navy/70">
                        {svc.description}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </section>

          {/* INTERACTIVE WORK PORTFOLIO PREVIEW */}
          <section className="border-y border-navy/10 bg-ivory-warm py-12 sm:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                    Signature Installations
                  </p>
                  <h2 className="font-display mt-2 text-3xl font-semibold text-navy sm:text-4xl lg:text-5xl">
                    Explore Our Completed Work
                  </h2>
                </div>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 self-start rounded-full bg-navy px-6 py-3 text-xs font-semibold text-ivory transition hover:bg-navy-light sm:self-auto"
                >
                  View All {portfolio.length} Designs
                  <ArrowRight className="h-3.5 w-3.5 text-gold-light" />
                </Link>
              </div>

              <PortfolioGallery
                items={portfolio}
                limit={6}
                onRequestQuote={(cat) => openConsultation(cat)}
              />
            </div>
          </section>

          {/* WORK LOCATIONS SHOWCASE */}
          <LocationsShowcase
            portfolio={portfolio}
            onRequestQuote={() => openConsultation("Full Home Interiors")}
          />

          {/* WHY ANUP INTERIORS */}
          <section className="bg-navy py-12 text-ivory sm:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="mb-8 text-center sm:mb-12">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
                  The Anup Interiors Standard
                </p>
                <h2 className="font-display mt-2 text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
                  Why Homeowners Choose Us
                </h2>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {PILLARS.map((pillar) => {
                  const IconComp = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
                    >
                      <div className="mb-4 inline-flex rounded-2xl bg-gold/20 p-3 text-gold-light">
                        <IconComp className="h-6 w-6" />
                      </div>
                      <h3 className="font-display text-2xl font-semibold text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ivory/75">
                        {pillar.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* CLIENT STORIES */}
          {clientStories.length > 0 && (
            <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
              <div className="mb-8 text-center sm:mb-10">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                  Happy Homeowners
                </p>
                <h2 className="font-display mt-2 text-3xl font-semibold text-navy sm:text-4xl lg:text-5xl">
                  Recent Homes & Reviews
                </h2>
              </div>

              <ClientStoriesCarousel
                stories={clientStories}
                onRequestQuote={(homeType) => openConsultation(homeType)}
              />
            </section>
          )}

          {/* FAQs */}
          <div className="border-t border-navy/10 bg-ivory-warm">
            <FaqAccordion
              title="Frequently Asked Questions"
              items={HOME_FAQS}
            />
          </div>

          {/* DIRECT CONTACT SECTION */}
          <div className="border-t border-navy/10 bg-ivory">
            <ContactSection
              onOpenConsultation={() => openConsultation("Full Home Interiors")}
            />
          </div>
        </>
      )}
    </SiteShell>
  );
}
