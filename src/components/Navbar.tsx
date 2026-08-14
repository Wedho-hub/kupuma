"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LogoMark } from "./Logo";

const leftLinks = [
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
];

const rightLinks = [
  { href: "/repatriation", label: "Repatriation" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const textColor = scrolled ? "text-ink" : "text-cream";

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-500 ${
        scrolled ? "bg-cream/95 backdrop-blur-md shadow-[0_2px_24px_rgba(0,0,0,0.08)]" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 md:h-24 flex items-center justify-between gap-4">
        <nav className="hidden md:flex items-center gap-8 flex-1">
          {leftLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-semibold tracking-wide hover:text-gold transition-colors duration-300 ${textColor}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/"
          data-tone={scrolled ? "dark" : "light"}
          className="group/logo flex items-center gap-3 mx-auto md:mx-0 shrink-0"
          aria-label="Kupuma Funeral Services — home"
        >
          <LogoMark tone="auto" priority className="h-10 w-10 md:h-13 md:w-13" sizes="56px" />
          <span className="flex flex-col leading-none">
            <span className={`font-serif text-2xl md:text-3xl tracking-wide transition-colors duration-300 ${textColor}`}>
              Kupuma
            </span>
            <span className="text-[10px] uppercase tracking-[0.35em] text-gold mt-1">Rest from Work</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 flex-1 justify-end">
          {rightLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-semibold tracking-wide hover:text-gold transition-colors duration-300 ${textColor}`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="tel:+27665270857"
            className="bg-gold hover:bg-gold-light text-deep text-sm font-bold px-5 py-2.5 rounded-full transition-colors duration-300 shadow-sm"
          >
            Call Now
          </Link>
        </nav>

        <button
          className={`md:hidden p-2 rounded-md transition-colors ${textColor}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden bg-deep overflow-hidden"
          >
            <nav className="flex flex-col px-6 py-6 gap-1">
              {[...leftLinks, ...rightLinks].map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block text-cream text-base font-medium py-3 border-b border-white/10 hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <Link
                href="tel:+27665270857"
                onClick={() => setMenuOpen(false)}
                className="mt-5 bg-gold hover:bg-gold-light text-deep text-center font-bold px-5 py-3 rounded-full transition-colors"
              >
                Call Now — 24/7
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
