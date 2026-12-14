"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ChevronDown,
  Compass,
  Home,
  Instagram,
  LayoutGrid,
  MapPin,
  Menu,
  Phone,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import { CONTACT_INFO, PORTFOLIO_CATEGORIES } from "@/data/siteData";
import { useBodyScrollLock } from "@/lib/useBodyScrollLock";

interface NavbarProps {
  onOpenConsultation: (defaultCategory?: string) => void;
}

export default function Navbar({ onOpenConsultation }: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuTop, setMenuTop] = useState(68);
  const [portfolioOpen, setPortfolioOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const toggleMobileMenu = () => {
    if (!mobileOpen) {
      const bottom = headerRef.current?.getBoundingClientRect().bottom ?? 60;
      setMenuTop(Math.round(bottom) + 8);
    }
    setMobileOpen((prev) => !prev);
  };

  useBodyScrollLock(mobileOpen, menuRef, () => setMobileOpen(false));

  useEffect(() => {
    if (!mobileOpen) return;

    const handleOutside = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      const inHeader = headerRef.current?.contains(target);
      const inMenu = menuRef.current?.contains(target);
      if (!inHeader && !inMenu) {
        setMobileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside);

    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
    };
  }, [mobileOpen]);

  const navItemClass = (active: boolean) =>
    `flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
      active
        ? "border-navy bg-navy text-ivory shadow-sm"
        : "border-navy/10 bg-white text-navy hover:border-gold/40"
    }`;

  return (
    <>
      {/* Full-Screen Glass Blur Backdrop when mobile menu is open */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
            className="fixed inset-0 z-[35] bg-navy-dark/45 lg:hidden"
          />
        )}
      </AnimatePresence>

      <header
        ref={headerRef}
        className="sticky top-0 z-40 border-b border-navy/10 bg-[#F4F2ED]/95 backdrop-blur-md"
      >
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
            className="hidden items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-xs font-semibold tracking-wide text-ivory shadow-sm transition hover:bg-navy-light sm:inline-flex"
          >
            <Sparkles className="h-3.5 w-3.5 text-gold-light" />
            Book Free Consultation
          </button>

          <button
            type="button"
            onClick={toggleMobileMenu}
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
    </header>

      {/* Floating Compact Mobile Navigation Overlay (fixed outside sticky header) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            ref={menuRef}
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            style={{ top: menuTop }}
            className="fixed inset-x-3 z-50 overflow-hidden rounded-2xl border border-navy/15 bg-[#F4F2ED] shadow-2xl lg:hidden"
          >
            <div className="max-h-[65dvh] space-y-2.5 overflow-y-auto overscroll-contain p-3">
              {/* Primary Pages in compact 2x2 grid */}
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className={navItemClass(pathname === "/")}
                >
                  <Home
                    className={`h-3.5 w-3.5 shrink-0 ${
                      pathname === "/" ? "text-gold-light" : "text-gold"
                    }`}
                  />
                  <span>Home</span>
                </Link>

                <Link
                  href="/locations"
                  onClick={() => setMobileOpen(false)}
                  className={navItemClass(pathname === "/locations")}
                >
                  <MapPin
                    className={`h-3.5 w-3.5 shrink-0 ${
                      pathname === "/locations" ? "text-gold-light" : "text-gold"
                    }`}
                  />
                  <span>Locations</span>
                </Link>

                <Link
                  href="/about"
                  onClick={() => setMobileOpen(false)}
                  className={navItemClass(pathname === "/about")}
                >
                  <Compass
                    className={`h-3.5 w-3.5 shrink-0 ${
                      pathname === "/about" ? "text-gold-light" : "text-gold"
                    }`}
                  />
                  <span>About Us</span>
                </Link>

                <Link
                  href="/admin"
                  onClick={() => setMobileOpen(false)}
                  className={navItemClass(pathname === "/admin")}
                >
                  <SlidersHorizontal
                    className={`h-3.5 w-3.5 shrink-0 ${
                      pathname === "/admin" ? "text-gold-light" : "text-gold"
                    }`}
                  />
                  <span>Studio Push</span>
                </Link>
              </div>

              {/* Compact Furniture Portfolio Card */}
              <div className="rounded-xl border border-navy/10 bg-white p-2.5 shadow-sm">
                <div className="mb-2 flex items-center justify-between px-0.5">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy">
                    <LayoutGrid className="h-3 w-3 text-gold" />
                    Furniture Portfolio
                  </span>
                  <Link
                    href="/portfolio"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-gold hover:underline"
                  >
                    View All
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-1.5">
                  {PORTFOLIO_CATEGORIES.map((cat) => {
                    const active = pathname === `/portfolio/${cat.slug}`;
                    return (
                      <Link
                        key={cat.slug}
                        href={`/portfolio/${cat.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className={`truncate rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition ${
                          active
                            ? "border-gold bg-gold text-white"
                            : "border-navy/10 bg-ivory-warm text-navy/85 hover:border-gold/50"
                        }`}
                      >
                        {cat.name}
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Subtle Quick Links Row */}
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-navy/10 bg-white py-2 text-[11px] font-semibold text-navy"
                >
                  <Phone className="h-3 w-3 text-gold" />
                  {CONTACT_INFO.phoneDisplay}
                </a>
                <a
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-navy/10 bg-white py-2 text-[11px] font-semibold text-navy"
                >
                  <Instagram className="h-3 w-3 text-gold" />
                  {CONTACT_INFO.instagramHandle}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
