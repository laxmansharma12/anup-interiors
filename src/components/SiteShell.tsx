"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle, Phone, Sparkles } from "lucide-react";
import { CONTACT_INFO, type FestiveOffer } from "@/data/siteData";
import FestiveBanner from "./FestiveBanner";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ConsultationModal from "./modals/ConsultationModal";

interface SiteShellProps {
  festiveOffer: FestiveOffer;
  children: (openConsultation: (defaultCategory?: string) => void) => React.ReactNode;
}

export default function SiteShell({ festiveOffer, children }: SiteShellProps) {
  const pathname = usePathname();
  const [modalOpen, setModalOpen] = useState(false);
  const [defaultCategory, setDefaultCategory] = useState<string | undefined>();

  const openConsultation = (cat?: string) => {
    setDefaultCategory(cat);
    setModalOpen(true);
  };

  const showMobileStickyBar = !pathname.startsWith("/admin");

  return (
    <div className="flex min-h-screen flex-col">
      <FestiveBanner
        offer={festiveOffer}
        onClaimOffer={() => openConsultation("Full Home Interiors")}
      />
      <Navbar onOpenConsultation={openConsultation} />
      <main className="flex-1">{children(openConsultation)}</main>
      <Footer onOpenConsultation={() => openConsultation()} />

      {/* Mobile Bottom Sticky Quick-Action Bar */}
      {showMobileStickyBar && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-navy/10 bg-[#F4F2ED]/95 px-3 py-2 backdrop-blur-md shadow-[0_-6px_24px_rgba(19,32,53,0.08)] sm:hidden">
          <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-navy/15 bg-white py-2.5 text-xs font-semibold text-navy"
            >
              <Phone className="h-3.5 w-3.5 text-gold" />
              Call
            </a>
            <a
              href={CONTACT_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-navy/15 bg-white py-2.5 text-xs font-semibold text-navy"
            >
              <MessageCircle className="h-3.5 w-3.5 text-gold" />
              WhatsApp
            </a>
            <button
              type="button"
              onClick={() => openConsultation()}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-navy py-2.5 text-xs font-semibold text-ivory shadow-sm"
            >
              <Sparkles className="h-3.5 w-3.5 text-gold-light" />
              Free Quote
            </button>
          </div>
        </div>
      )}

      <ConsultationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultCategory={defaultCategory}
      />
    </div>
  );
}
