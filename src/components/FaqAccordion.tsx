"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import type { FaqItem } from "@/data/siteData";

export default function FaqAccordion({
  title,
  items,
}: {
  title: string;
  items: FaqItem[];
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="mb-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
          Questions & Answers
        </p>
        <h2 className="font-display mt-2 text-3xl font-semibold text-navy sm:text-4xl">
          {title}
        </h2>
      </div>

      <div className="space-y-3">
        {items.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={item.question}
              className="overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-sm"
            >
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-ivory/60"
              >
                <span className="text-sm font-semibold text-navy sm:text-base">
                  {item.question}
                </span>
                <span className="shrink-0 rounded-full bg-ivory p-1.5 text-gold">
                  {isOpen ? (
                    <Minus className="h-4 w-4" />
                  ) : (
                    <Plus className="h-4 w-4" />
                  )}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22 }}
                  >
                    <p className="border-t border-navy/5 px-5 py-4 text-sm leading-relaxed text-navy/75">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
