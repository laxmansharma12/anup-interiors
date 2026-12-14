"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import { CONTACT_INFO } from "@/data/siteData";

interface ContactSectionProps {
  onOpenConsultation?: () => void;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  className?: string;
}

export default function ContactSection({
  onOpenConsultation,
  eyebrow = "Direct Studio Contact",
  title = "Speak With Our Design Team",
  subtitle = "Reach out directly by phone, WhatsApp, email, or Instagram for project estimates, floor plan reviews, and site visits.",
  className = "",
}: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<"phone" | "email" | null>(null);

  const handleCopy = async (value: string, field: "phone" | "email") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard API unavailable in this context
    }
  };

  return (
    <section
      id="contact"
      className={`mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 ${className}`}
    >
      <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            {eyebrow}
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold text-navy sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-navy/70">
            {subtitle}
          </p>
        </div>

        {onOpenConsultation && (
          <button
            type="button"
            onClick={onOpenConsultation}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-navy px-6 py-3 text-xs font-semibold text-ivory shadow-sm transition hover:bg-navy-light sm:self-auto"
          >
            <Sparkles className="h-3.5 w-3.5 text-gold-light" />
            Book Free Consultation
          </button>
        )}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {/* Phone & WhatsApp Card */}
        <div className="flex flex-col justify-between rounded-3xl border border-navy/10 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-gold/40 hover:shadow-md">
          <div>
            <div className="flex items-center justify-between">
              <div className="inline-flex rounded-2xl bg-ivory p-3 text-gold">
                <Phone className="h-5 w-5" />
              </div>
              <button
                type="button"
                onClick={() => handleCopy(CONTACT_INFO.phoneRaw, "phone")}
                aria-label="Copy phone number"
                className="inline-flex items-center gap-1 rounded-full border border-navy/10 bg-ivory-warm px-3 py-1 text-[11px] font-medium text-navy/75 transition hover:border-gold/40 hover:text-navy"
              >
                {copiedField === "phone" ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-600" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-navy/55">
              Call or WhatsApp
            </p>
            <a
              href={CONTACT_INFO.phoneHref}
              className="font-display mt-1 block text-2xl font-semibold text-navy transition hover:text-gold"
            >
              {CONTACT_INFO.phoneDisplay}
            </a>
            <p className="mt-2 text-xs leading-relaxed text-navy/70">
              Speak directly for quick estimates, material queries, or scheduling an on-site measurement.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-navy px-4 py-2.5 text-xs font-semibold text-ivory transition hover:bg-navy-light"
            >
              <Phone className="h-3.5 w-3.5 text-gold-light" />
              Call Now
            </a>
            <a
              href={CONTACT_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-navy/15 bg-ivory-warm px-4 py-2.5 text-xs font-semibold text-navy transition hover:border-gold hover:bg-gold-pale/40"
            >
              <MessageCircle className="h-3.5 w-3.5 text-gold" />
              WhatsApp
            </a>
          </div>
        </div>

        {/* Email Card */}
        <div className="flex flex-col justify-between rounded-3xl border border-navy/10 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-gold/40 hover:shadow-md">
          <div>
            <div className="flex items-center justify-between">
              <div className="inline-flex rounded-2xl bg-ivory p-3 text-gold">
                <Mail className="h-5 w-5" />
              </div>
              <button
                type="button"
                onClick={() => handleCopy(CONTACT_INFO.email, "email")}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1 rounded-full border border-navy/10 bg-ivory-warm px-3 py-1 text-[11px] font-medium text-navy/75 transition hover:border-gold/40 hover:text-navy"
              >
                {copiedField === "email" ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-600" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-navy/55">
              Email Us
            </p>
            <a
              href={CONTACT_INFO.emailHref}
              className="font-display mt-1 block break-all text-xl font-semibold text-navy transition hover:text-gold sm:text-2xl"
            >
              {CONTACT_INFO.email}
            </a>
            <p className="mt-2 text-xs leading-relaxed text-navy/70">
              Send your apartment floor plans, reference inspirations, or commercial interior inquiries anytime.
            </p>
          </div>

          <div className="mt-6">
            <a
              href={CONTACT_INFO.emailHref}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-gold-light"
            >
              <Mail className="h-3.5 w-3.5" />
              Send Email Inquiry
            </a>
          </div>
        </div>

        {/* Instagram Card */}
        <div className="flex flex-col justify-between rounded-3xl border border-navy/10 bg-navy p-6 text-ivory shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
          <div>
            <div className="flex items-center justify-between">
              <div className="inline-flex rounded-2xl bg-gold/20 p-3 text-gold-light">
                <Instagram className="h-5 w-5" />
              </div>
              <span className="rounded-full border border-gold/35 bg-gold/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-gold-pale">
                Recent Work
              </span>
            </div>

            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-light">
              Follow on Instagram
            </p>
            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display mt-1 block text-2xl font-semibold text-white transition hover:text-gold-pale"
            >
              {CONTACT_INFO.instagramHandle}
            </a>
            <p className="mt-2 text-xs leading-relaxed text-ivory/75">
              Explore live site handovers, modular kitchen walkthroughs, custom wardrobe finishes, and design reels.
            </p>
          </div>

          <div className="mt-6">
            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold/40 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-gold hover:border-gold"
            >
              <Instagram className="h-3.5 w-3.5" />
              View Instagram Profile
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Office Location Card */}
        <div className="flex flex-col justify-between rounded-3xl border border-navy/10 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-gold/40 hover:shadow-md">
          <div>
            <div className="flex items-center justify-between">
              <div className="inline-flex rounded-2xl bg-ivory p-3 text-gold">
                <MapPin className="h-5 w-5" />
              </div>
              <span className="rounded-full border border-navy/10 bg-ivory-warm px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-navy/70">
                Google Maps
              </span>
            </div>

            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-navy/55">
              Visit Our Office
            </p>
            <a
              href={CONTACT_INFO.officeMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display mt-1 block text-2xl font-semibold text-navy transition hover:text-gold"
            >
              Anup Interiors Studio
            </a>
            <p className="mt-2 text-xs leading-relaxed text-navy/70">
              Open our studio location in Google Maps for turn-by-turn directions to meet our design team in person.
            </p>
          </div>

          <div className="mt-6">
            <a
              href={CONTACT_INFO.officeMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-navy/15 bg-ivory-warm px-4 py-2.5 text-xs font-semibold text-navy transition hover:border-gold hover:bg-gold-pale/40"
            >
              <MapPin className="h-3.5 w-3.5 text-gold" />
              Get Directions
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
