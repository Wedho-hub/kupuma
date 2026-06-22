"use client";

import Link from "next/link";
import { motion } from "motion/react";
import Reveal from "./Reveal";

interface PricingCardProps {
  name: string;
  price: string;
  unit?: string;
  description: string;
  features: string[];
  featured?: boolean;
  ctaLabel?: string;
  delay?: number;
}

export default function PricingCard({
  name,
  price,
  unit = "from",
  description,
  features,
  featured = false,
  ctaLabel = "Enquire About This Plan",
  delay = 0,
}: PricingCardProps) {
  return (
    <Reveal delay={delay} className="h-full">
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className={`relative h-full flex flex-col rounded-2xl p-8 ${
          featured
            ? "bg-deep text-cream shadow-2xl ring-2 ring-gold"
            : "bg-white text-ink border border-deep/10 shadow-sm"
        }`}
      >
        {featured && (
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold text-deep text-[11px] font-bold uppercase tracking-widest px-4 py-1 rounded-full shadow">
            Most Chosen
          </span>
        )}
        <h3 className={`font-serif text-xl font-semibold ${featured ? "text-cream" : "text-deep"}`}>{name}</h3>
        <p className={`text-sm mt-2 leading-relaxed ${featured ? "text-cream/70" : "text-ink/60"}`}>
          {description}
        </p>
        <div className="mt-6 flex items-baseline gap-2">
          <span className={`text-xs uppercase tracking-widest ${featured ? "text-gold" : "text-gold"}`}>
            {unit}
          </span>
          <span className={`font-serif text-3xl font-semibold ${featured ? "text-cream" : "text-deep"}`}>
            {price}
          </span>
        </div>
        <ul className="mt-7 space-y-3 flex-1">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-sm">
              <span className={`mt-0.5 ${featured ? "text-gold" : "text-gold"}`}>✓</span>
              <span className={featured ? "text-cream/85" : "text-ink/75"}>{feature}</span>
            </li>
          ))}
        </ul>
        <Link
          href="/contact"
          className={`mt-8 text-center font-semibold text-sm px-6 py-3 rounded-full transition-colors duration-300 ${
            featured
              ? "bg-gold text-deep hover:bg-gold-light"
              : "bg-deep text-cream hover:bg-deep-light"
          }`}
        >
          {ctaLabel}
        </Link>
      </motion.div>
    </Reveal>
  );
}
