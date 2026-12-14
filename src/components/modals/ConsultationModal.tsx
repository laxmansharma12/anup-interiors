"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  CheckCircle2,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { CONTACT_INFO, PORTFOLIO_CATEGORIES } from "@/data/siteData";
import { useBodyScrollLock } from "@/lib/useBodyScrollLock";

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultCategory?: string;
}

const HOME_TYPES = ["1 BHK", "2 BHK", "3 BHK", "Villa", "Duplex"];
const CITIES = ["Bengaluru", "Mysuru", "Hyderabad", "Chennai", "Pune"];

export default function ConsultationModal({
  isOpen,
  onClose,
  defaultCategory,
}: ConsultationModalProps) {
  const [homeType, setHomeType] = useState("2 BHK");
  const [city, setCity] = useState("Bengaluru");
  const [category, setCategory] = useState(defaultCategory || "Full Home Interiors");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const modalRef = useRef<HTMLDivElement>(null);

  useBodyScrollLock(isOpen, modalRef, onClose);

  useEffect(() => {
    if (defaultCategory) {
      setCategory(defaultCategory);
    }
  }, [defaultCategory]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || phone.length < 10) {
      setError("Please enter your name and a valid 10-digit mobile number.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/consultations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone,
          city,
          homeType,
          category,
        }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Could not submit");
      }
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setName("");
        setPhone("");
        onClose();
      }, 4500);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-dark/70 p-3 backdrop-blur-sm sm:p-4"
          onClick={onClose}
        >
          <motion.div
            ref={modalRef}
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[88dvh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-3xl border border-navy/10 bg-ivory-warm shadow-2xl md:grid-cols-5"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close consultation modal"
              className="absolute right-3 top-3 z-10 rounded-full bg-white/95 p-2.5 text-navy shadow-sm transition hover:bg-white sm:right-4 sm:top-4 sm:p-2"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Left Visual Panel */}
            <div className="relative hidden md:col-span-2 md:block">
              <img
                src="/images/pop-img.jpg"
                alt="Anup Interiors consultation"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-navy-dark/30 to-transparent p-6 flex flex-col justify-end text-ivory">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                  Anup Interiors
                </p>
                <h3 className="font-display mt-1 text-2xl font-semibold text-white">
                  Complimentary 3D Design Session
                </h3>
                <p className="mt-1.5 text-xs text-ivory/80">
                  No login required. Share your floor plan requirements and our senior designer will connect with you.
                </p>
              </div>
            </div>

            {/* Right Form */}
            <div className="p-5 sm:p-8 md:col-span-3">
              {submitted ? (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
                  <CheckCircle2 className="h-14 w-14 text-emerald-600" />
                  <h3 className="font-display mt-4 text-3xl font-semibold text-navy">
                    Consultation Booked!
                  </h3>
                  <p className="mt-2 max-w-sm text-sm text-navy/75">
                    Thank you, {name}. Our design team in {city} will call you shortly on +91 {phone}.
                  </p>
                  <a
                    href={`https://wa.me/91${CONTACT_INFO.phoneRaw}?text=${encodeURIComponent(
                      `Hi Anup Interiors, I just booked a consultation.\nName: ${name}\nMobile: +91 ${phone}\nProperty: ${homeType} in ${city}\nFocus: ${category}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-gold-light"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send Details on WhatsApp Now
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                      Free Design Consultation
                    </p>
                    <h2 className="font-display text-2xl font-semibold text-navy sm:text-3xl">
                      Tell us about your home
                    </h2>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-navy/75">
                      Property Type
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {HOME_TYPES.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setHomeType(type)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                            homeType === type
                              ? "bg-navy text-ivory"
                              : "border border-navy/15 bg-white text-navy/80 hover:border-navy/35"
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-navy/75">
                      City / Location
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {CITIES.map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setCity(c)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                            city === c
                              ? "bg-gold text-white"
                              : "border border-navy/15 bg-white text-navy/80 hover:border-gold/40"
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="consult-category"
                      className="mb-1 block text-xs font-semibold text-navy/75"
                    >
                      Furniture / Space Focus
                    </label>
                    <select
                      id="consult-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full rounded-xl border border-navy/15 bg-white px-3.5 py-2.5 text-base text-navy outline-none focus:border-gold sm:text-sm"
                    >
                      <option value="Full Home Interiors">Full Home Interiors</option>
                      {PORTFOLIO_CATEGORIES.map((cat) => (
                        <option key={cat.slug} value={cat.name}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="consult-name"
                        className="mb-1 block text-xs font-semibold text-navy/75"
                      >
                        Your Name
                      </label>
                      <input
                        id="consult-name"
                        type="text"
                        value={name}
                        onChange={(e) =>
                          setName(e.target.value.replace(/[^A-Za-z\s]/g, ""))
                        }
                        maxLength={35}
                        placeholder="Full name"
                        required
                        className="w-full rounded-xl border border-navy/15 bg-white px-3.5 py-2.5 text-base text-navy outline-none focus:border-gold sm:text-sm"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="consult-phone"
                        className="mb-1 block text-xs font-semibold text-navy/75"
                      >
                        Mobile Number
                      </label>
                      <div className="flex items-center rounded-xl border border-navy/15 bg-white px-3 focus-within:border-gold">
                        <span className="text-xs font-semibold text-navy/60">+91</span>
                        <input
                          id="consult-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) =>
                            setPhone(e.target.value.replace(/[^0-9]/g, ""))
                          }
                          maxLength={10}
                          minLength={10}
                          placeholder="10-digit number"
                          required
                          className="w-full bg-transparent px-2 py-2.5 text-base text-navy outline-none sm:text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  {error && (
                    <p className="text-xs font-medium text-red-600">{error}</p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-full bg-navy py-3 text-sm font-semibold text-ivory shadow-md transition hover:bg-navy-light disabled:opacity-60"
                  >
                    {submitting ? "Booking..." : "Book Free Consultation"}
                  </button>

                  <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-navy/10 pt-3 text-xs text-navy/70">
                    <a
                      href={CONTACT_INFO.phoneHref}
                      className="inline-flex items-center gap-1.5 font-medium transition hover:text-gold"
                    >
                      <Phone className="h-3.5 w-3.5 text-gold" />
                      {CONTACT_INFO.phoneDisplay}
                    </a>
                    <a
                      href={CONTACT_INFO.emailHref}
                      className="inline-flex items-center gap-1.5 font-medium transition hover:text-gold"
                    >
                      <Mail className="h-3.5 w-3.5 text-gold" />
                      {CONTACT_INFO.email}
                    </a>
                    <a
                      href={CONTACT_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium transition hover:text-gold"
                    >
                      <Instagram className="h-3.5 w-3.5 text-gold" />
                      {CONTACT_INFO.instagramHandle}
                    </a>
                    <a
                      href={CONTACT_INFO.officeMapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium transition hover:text-gold"
                    >
                      <MapPin className="h-3.5 w-3.5 text-gold" />
                      Office Map
                    </a>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
