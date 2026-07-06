"use client";

import Link from "next/link";
import Image from "next/image";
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

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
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

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:block relative"
        >
          <div className="relative aspect-4/5 rounded-3xl overflow-hidden border border-gold/20 shadow-2xl">
            <Image
              src="/assets/rangeRoverHearse.jpeg"
              alt="A dignified Kupuma hearse, ready for a respectful final journey"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 0px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-deep/70 via-deep/0 to-deep/10" />
            <div className="absolute bottom-5 left-5 right-5 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl px-5 py-4">
              <p className="text-gold text-xs font-semibold uppercase tracking-widest">Our Fleet</p>
              <p className="text-cream text-sm mt-1 leading-snug">
                Dignified, well-maintained vehicles for every journey home.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
