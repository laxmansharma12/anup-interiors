"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Compass,
  Home,
  Instagram,
  LayoutGrid,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import { CONTACT_INFO, PORTFOLIO_CATEGORIES } from "@/data/siteData";

interface NavbarProps {
  onOpenConsultation: (defaultCategory?: string) => void;
}

export default function Navbar({ onOpenConsultation }: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [portfolioOpen, setPortfolioOpen] = useState(false);

  const navItemClass = (active: boolean) =>
    `flex items-center justify-between rounded-2xl px-3.5 py-3 text-sm font-semibold transition ${
      active
        ? "bg-navy text-ivory shadow-sm"
        : "bg-white/80 text-navy hover:bg-white"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-navy/10 bg-[#F4F2ED]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Logo matching #F4F2ED ivory surface seamlessly */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-3 focus:outline-none"
          aria-label="Anup Interiors Home"
        >
          <img
            src="/images/anup-logo-and-name-no-tagline.png"
            alt="Anup Interiors"
            className="h-9 w-auto rounded-md object-contain mix-blend-multiply sm:h-12"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          <Link
            href="/"
            className={`text-sm font-medium transition ${
              pathname === "/"
                ? "text-gold"
                : "text-navy/80 hover:text-navy"
            }`}
          >
            Home
          </Link>

          {/* Furniture Portfolio Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setPortfolioOpen(true)}
            onMouseLeave={() => setPortfolioOpen(false)}
          >
            <Link
              href="/portfolio"
              className={`flex items-center gap-1 text-sm font-medium transition ${
                pathname.startsWith("/portfolio")
                  ? "text-gold"
                  : "text-navy/80 hover:text-navy"
              }`}
            >
              Furniture Portfolio
              <ChevronDown className="h-4 w-4" />
            </Link>

            {portfolioOpen && (
              <div className="absolute left-0 top-full w-64 pt-2">
                <div className="rounded-2xl border border-navy/10 bg-white p-2 shadow-xl">
                  <Link
                    href="/portfolio"
                    className="block rounded-xl px-3 py-2 text-xs font-semibold uppercase tracking-wider text-gold hover:bg-ivory"
                  >
                    All Furniture &amp; Rooms
                  </Link>
                  <div className="my-1 h-px bg-navy/10" />
                  {PORTFOLIO_CATEGORIES.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/portfolio/${cat.slug}`}
                      className="block rounded-xl px-3 py-2 text-sm text-navy/85 transition hover:bg-ivory hover:text-navy"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/locations"
            className={`text-sm font-medium transition ${
              pathname === "/locations"
                ? "text-gold"
                : "text-navy/80 hover:text-navy"
            }`}
          >
            Locations
          </Link>

          <Link
            href="/about"
            className={`text-sm font-medium transition ${
              pathname === "/about"
                ? "text-gold"
                : "text-navy/80 hover:text-navy"
            }`}
          >
            About
          </Link>

          <Link
            href="/admin"
            className={`text-sm font-medium transition ${
              pathname === "/admin"
                ? "text-gold"
                : "text-navy/65 hover:text-navy"
            }`}
          >
            Studio Push
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <a
            href={CONTACT_INFO.phoneHref}
            className="hidden items-center gap-1.5 rounded-full border border-navy/15 bg-white/80 px-3.5 py-2 text-xs font-semibold text-navy transition hover:border-gold hover:text-gold xl:inline-flex"
            title={`Call ${CONTACT_INFO.phoneDisplay}`}
          >
            <Phone className="h-3.5 w-3.5 text-gold" />
            {CONTACT_INFO.phoneDisplay}
          </a>

          <a
            href={CONTACT_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow Anup Interiors on Instagram"
            title={`Instagram ${CONTACT_INFO.instagramHandle}`}
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-navy/15 bg-white/80 text-navy transition hover:border-gold hover:text-gold sm:inline-flex"
          >
            <Instagram className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => onOpenConsultation()}
            className="inline-flex items-center gap-1.5 rounded-full bg-navy px-3.5 py-2 text-[11px] font-semibold tracking-wide text-ivory shadow-sm transition hover:bg-navy-light sm:px-5 sm:py-2.5 sm:text-xs"
          >
            <Sparkles className="h-3 w-3 text-gold-light sm:h-3.5 sm:w-3.5" />
            <span className="sm:hidden">Free Quote</span>
            <span className="hidden sm:inline">Book Free Consultation</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border transition lg:hidden ${
              mobileOpen
                ? "border-navy bg-navy text-ivory"
                : "border-navy/15 bg-white/80 text-navy hover:border-navy/35"
            }`}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t border-navy/10 bg-[#F4F2ED] shadow-xl lg:hidden"
          >
            <div className="max-h-[calc(100dvh-64px)] space-y-4 overflow-y-auto px-4 pb-6 pt-4">
              {/* Primary Pages */}
              <div className="space-y-2">
                <p className="px-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-navy/50">
                  Navigation
                </p>

                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className={navItemClass(pathname === "/")}
                >
                  <span className="flex items-center gap-3">
                    <Home
                      className={`h-4 w-4 ${
                        pathname === "/" ? "text-gold-light" : "text-gold"
                      }`}
                    />
                    Home
                  </span>
                  <ChevronRight className="h-4 w-4 opacity-50" />
                </Link>

                <Link
                  href="/locations"
                  onClick={() => setMobileOpen(false)}
                  className={navItemClass(pathname === "/locations")}
                >
                  <span className="flex items-center gap-3">
                    <MapPin
                      className={`h-4 w-4 ${
                        pathname === "/locations"
                          ? "text-gold-light"
                          : "text-gold"
                      }`}
                    />
                    Work Locations
                  </span>
                  <ChevronRight className="h-4 w-4 opacity-50" />
                </Link>

                <Link
                  href="/about"
                  onClick={() => setMobileOpen(false)}
                  className={navItemClass(pathname === "/about")}
                >
                  <span className="flex items-center gap-3">
                    <Compass
                      className={`h-4 w-4 ${
                        pathname === "/about" ? "text-gold-light" : "text-gold"
                      }`}
                    />
                    About Studio
                  </span>
                  <ChevronRight className="h-4 w-4 opacity-50" />
                </Link>
              </div>

              {/* Furniture Portfolio Card */}
              <div className="rounded-2xl border border-navy/10 bg-white p-3.5 shadow-sm">
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-navy">
                    <LayoutGrid className="h-3.5 w-3.5 text-gold" />
                    Furniture Portfolio
                  </span>
                  <Link
                    href="/portfolio"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-gold hover:underline"
                  >
                    View All
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {PORTFOLIO_CATEGORIES.map((cat) => {
                    const active = pathname === `/portfolio/${cat.slug}`;
                    return (
                      <Link
                        key={cat.slug}
                        href={`/portfolio/${cat.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                          active
                            ? "border-gold bg-gold text-white shadow-sm"
                            : "border-navy/10 bg-ivory-warm text-navy/85 hover:border-gold/50"
                        }`}
                      >
                        <span className="truncate">{cat.name}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Studio Push (Admin) */}
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className={navItemClass(pathname === "/admin")}
              >
                <span className="flex items-center gap-3">
                  <SlidersHorizontal
                    className={`h-4 w-4 ${
                      pathname === "/admin" ? "text-gold-light" : "text-gold"
                    }`}
                  />
                  Studio Push (Admin)
                </span>
                <ChevronRight className="h-4 w-4 opacity-50" />
              </Link>

              {/* Quick Connect + Primary CTA */}
              <div className="space-y-2.5 border-t border-navy/10 pt-3">
                <div className="grid grid-cols-3 gap-2">
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-navy/15 bg-white py-2.5 text-xs font-semibold text-navy"
                  >
                    <Phone className="h-3.5 w-3.5 text-gold" />
                    Call
                  </a>
                  <a
                    href={CONTACT_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-navy/15 bg-white py-2.5 text-xs font-semibold text-navy"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-gold" />
                    WhatsApp
                  </a>
                  <a
                    href={CONTACT_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-navy/15 bg-white py-2.5 text-xs font-semibold text-navy"
                  >
                    <Instagram className="h-3.5 w-3.5 text-gold" />
                    Instagram
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenConsultation();
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold py-3 text-sm font-semibold text-white shadow-md transition hover:bg-gold-light"
                >
                  <Sparkles className="h-4 w-4" />
                  Book Free Consultation
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
