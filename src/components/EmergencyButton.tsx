"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export default function EmergencyButton() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="bg-deep text-cream rounded-2xl shadow-2xl p-5 w-64"
          >
            <p className="font-serif text-lg leading-snug">Immediate Assistance</p>
            <p className="text-xs text-cream/70 mt-1 mb-4">
              We answer day and night. You do not have to face this alone.
            </p>
            <div className="flex flex-col gap-2">
              <a
                href="tel:+27000000000"
                className="flex items-center justify-center gap-2 bg-gold text-deep font-semibold text-sm py-2.5 rounded-full hover:bg-gold-light transition-colors"
              >
                Call Now
              </a>
              <a
                href="https://wa.me/27000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-white/10 border border-white/20 text-cream font-semibold text-sm py-2.5 rounded-full hover:bg-white/20 transition-colors"
              >
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Emergency assistance"
        className="relative w-16 h-16 rounded-full bg-gold text-deep shadow-xl flex items-center justify-center animate-pulse-ring"
      >
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
          />
        </svg>
      </button>
    </div>
  );
}
