"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { storage, trailer, van, brand } from "@/lib/media";
import { LogoMark } from "./Logo";

const ease = [0.22, 1, 0.36, 1] as const;

const capabilities = [trailer, storage];

const sparkles = [
  { top: "12%", left: "62%", delay: "0s", size: "h-1.5 w-1.5" },
  { top: "68%", left: "88%", delay: "0.8s", size: "h-1 w-1" },
  { top: "34%", left: "94%", delay: "1.6s", size: "h-1.5 w-1.5" },
  { top: "82%", left: "70%", delay: "2.4s", size: "h-1 w-1" },
];

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[92svh] items-center overflow-hidden bg-deep text-cream pt-32 pb-20 md:pt-40 md:pb-24">
      {/* A composed graphic backdrop, built from the emblem's own shapes,
          rather than a single photograph carrying the whole hero. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-linear-to-br from-deep via-deep to-[#0b1c2f]" />
        <div className="absolute inset-0 [background:radial-gradient(60%_55%_at_80%_35%,rgba(201,168,118,0.16),transparent_60%),radial-gradient(45%_45%_at_10%_90%,rgba(36,71,108,0.6),transparent_65%)]" />

        {/* The dove-and-lotus mark, oversized and barely-there, anchoring the
            right side the way it anchors the logo itself. */}
        <Image
          src={brand.markLight}
          alt=""
          aria-hidden="true"
          width={900}
          height={1065}
          sizes="760px"
          className="absolute -right-32 top-1/2 hidden w-[34rem] -translate-y-1/2 opacity-[0.05] md:block lg:w-[42rem]"
        />

        {/* Orbit rings, echoing the circle the emblem sits inside. */}
        <svg
          className="absolute right-[-7rem] top-1/2 hidden h-[36rem] w-[36rem] -translate-y-1/2 animate-spin-slow lg:block"
          viewBox="0 0 400 400"
          fill="none"
        >
          <circle cx="200" cy="200" r="196" stroke="var(--gold)" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="1 11" />
        </svg>
        <svg
          className="absolute right-[-3rem] top-1/2 hidden h-[27rem] w-[27rem] -translate-y-1/2 animate-spin-slow-reverse lg:block"
          viewBox="0 0 400 400"
          fill="none"
        >
          <circle cx="200" cy="200" r="196" stroke="var(--gold)" strokeOpacity="0.3" strokeWidth="1" />
        </svg>

        {/* Ambient warmth, carried over from the brand's gold and navy. */}
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-gold/10 blur-3xl animate-float-soft" />
        <div
          className="absolute bottom-0 -left-20 h-80 w-80 rounded-full bg-deep-light/50 blur-3xl animate-float-soft"
          style={{ animationDelay: "1.5s" }}
        />

        {sparkles.map((s) => (
          <span
            key={s.top + s.left}
            className={`absolute hidden rounded-full bg-gold animate-twinkle md:block ${s.size}`}
            style={{ top: s.top, left: s.left, animationDelay: s.delay }}
          />
        ))}
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-8">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="mb-7 inline-flex items-center gap-3 rounded-full border border-gold/30 bg-deep/50 py-2 pl-2 pr-5 backdrop-blur-md"
          >
            <LogoMark tone="light" priority className="h-7 w-7" sizes="28px" />
            <span className="text-xs font-semibold uppercase tracking-widest text-gold">
              Western Cape · Available 24/7
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="font-serif text-4xl font-semibold leading-[1.1] drop-shadow-[0_2px_24px_rgba(0,0,0,0.35)] md:text-6xl"
          >
            A gentle hand to carry
            <span className="text-gold"> what feels too heavy</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-cream/80"
          >
            Kupuma means &ldquo;to rest from work.&rdquo; We take on the practical burden of saying goodbye —
            documentation, care for your loved one, and repatriation home — even if there is no policy in place.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <Link
              href="/contact?type=urgent"
              className="rounded-full bg-gold px-8 py-4 text-center text-base font-bold text-deep shadow-lg shadow-gold/25 transition-colors duration-300 hover:bg-gold-light"
            >
              I Need Help Right Now
            </Link>
            <Link
              href="/pricing"
              className="rounded-full border border-cream/40 bg-deep/30 px-8 py-4 text-center text-base font-semibold text-cream backdrop-blur-sm transition-colors duration-300 hover:border-cream hover:bg-deep/60"
            >
              Plan Ahead — View Pricing
            </Link>
          </motion.div>

          {/* What we're equipped for, as compact chips rather than a photo rail —
              the framed van already carries the photography for this section. */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease }}
            className="mt-9 flex flex-wrap gap-3"
          >
            {capabilities.map((item) => (
              <div
                key={item.eyebrow}
                className="flex items-center gap-2.5 rounded-full border border-white/15 bg-deep/50 py-2 pl-3 pr-4 backdrop-blur-md transition-colors duration-300 hover:border-gold/40"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                <span className="text-xs font-medium text-cream/85">{item.eyebrow}</span>
              </div>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="mt-7 text-sm text-cream/75"
          >
            No policy? No problem. Flexible plans are always available.
          </motion.p>
        </div>

        {/* The fleet, presented as a single framed piece within the graphic
            composition rather than a full-bleed backdrop. */}
        <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.94, rotate: -1 }}
            animate={{ opacity: 1, scale: 1, rotate: -2 }}
            transition={{ duration: 0.9, delay: 0.3, ease }}
            className="rounded-[2rem] border border-gold/25 bg-deep-light/20 p-3 shadow-2xl shadow-black/50 backdrop-blur-sm"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem]">
              <Image
                src={van.image}
                alt={van.alt}
                fill
                preload
                placeholder="blur"
                sizes="(min-width: 1024px) 28rem, 90vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-deep/70 via-transparent to-deep/10" />
              <div className="absolute inset-0 rounded-[1.6rem] ring-1 ring-inset ring-white/10" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75, ease }}
            className="absolute -bottom-6 -left-6 flex items-center gap-3 rounded-2xl border border-white/15 bg-deep/85 px-5 py-4 shadow-xl backdrop-blur-md sm:-left-8"
          >
            <span className="font-serif text-2xl font-semibold text-gold">24/7</span>
            <span className="text-xs leading-snug text-cream/75">
              On call for
              <br />
              every family
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.9, ease }}
            className="absolute -top-5 -right-4 flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 bg-deep shadow-lg sm:-right-6"
          >
            <LogoMark tone="light" className="h-9 w-9" sizes="36px" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
