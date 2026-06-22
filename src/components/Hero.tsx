"use client";

import Link from "next/link";
import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="relative bg-deep text-cream overflow-hidden pt-40 pb-28 md:pt-52 md:pb-36">
      {/* Ambient decorative shapes */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-gold/10 blur-3xl animate-float-soft" />
        <div
          className="absolute bottom-0 -left-20 w-80 h-80 rounded-full bg-sage/10 blur-3xl animate-float-soft"
          style={{ animationDelay: "1.5s" }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 bg-white/8 border border-gold/30 text-gold text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-7"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            Western Cape · Available 24/7
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-4xl md:text-6xl font-semibold leading-[1.1]"
          >
            A gentle hand to carry
            <span className="text-gold"> what feels too heavy</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="text-lg text-cream/75 mt-7 leading-relaxed max-w-xl"
          >
            Kupuma means &ldquo;to rest from work.&rdquo; We take on the practical burden of saying goodbye —
            documentation, care for your loved one, and repatriation home — even if there is no policy in place.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row gap-4 mt-10"
          >
            <Link
              href="/contact?type=urgent"
              className="bg-gold hover:bg-gold-light text-deep font-bold px-8 py-4 rounded-full text-center transition-colors duration-300 text-base shadow-lg shadow-gold/20"
            >
              I Need Help Right Now
            </Link>
            <Link
              href="/pricing"
              className="border border-cream/30 hover:border-cream text-cream font-semibold px-8 py-4 rounded-full text-center transition-colors duration-300 text-base"
            >
              Plan Ahead — View Pricing
            </Link>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-cream/50 text-sm mt-8"
          >
            No policy? No problem. Flexible plans are always available.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
