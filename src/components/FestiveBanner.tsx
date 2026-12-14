"use client";

import React from "react";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import type { FestiveOffer } from "@/data/siteData";
import AmbientGoldShader from "./three/AmbientGoldShader";

interface FestiveBannerProps {
  offer: FestiveOffer;
  onClaimOffer: () => void;
}

export default function FestiveBanner({ offer, onClaimOffer }: FestiveBannerProps) {
  if (!offer.isActive) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="relative overflow-hidden border-b border-gold/30 bg-navy-dark text-ivory"
    >
      <AmbientGoldShader />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-shimmer h-full w-1/3 bg-gradient-to-r from-transparent via-gold/15 to-transparent" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-1.5 px-3 py-2 text-center sm:flex-row sm:gap-2 sm:px-6 sm:py-2.5 sm:text-left lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:justify-start sm:gap-2.5">
          <span className="inline-flex items-center gap-1 rounded-full border border-gold/40 bg-gold/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold-pale sm:px-2.5 sm:text-[11px]">
            <Sparkles className="h-2.5 w-2.5 text-gold-light sm:h-3 sm:w-3" />
            {offer.badge}
          </span>
          <span className="text-[11px] font-medium leading-snug text-ivory sm:text-sm">
            {offer.title}
          </span>
          <span className="hidden text-xs text-ivory/65 md:inline">
            • {offer.validUntil}
          </span>
        </div>

        <button
          type="button"
          onClick={onClaimOffer}
          className="shrink-0 rounded-full bg-gold px-3.5 py-1 text-[11px] font-semibold text-white shadow-sm transition hover:bg-gold-light sm:px-4 sm:text-xs"
        >
          {offer.ctaLabel}
        </button>
      </div>
    </motion.div>
  );
}
