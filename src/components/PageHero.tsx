import type { ReactNode } from "react";
import Image from "next/image";
import type { Photo } from "@/lib/media";
import { brand } from "@/lib/media";
import Reveal from "./Reveal";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  /** Sets the mood for the page — rendered full-bleed behind a deep scrim. */
  photo?: Photo;
  children?: ReactNode;
}

export default function PageHero({ eyebrow, title, description, photo, children }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-deep pt-36 pb-20 text-cream md:pt-44 md:pb-24">
      {photo && (
        <>
          <Image
            src={photo.image}
            alt=""
            aria-hidden="true"
            fill
            preload
            placeholder="blur"
            sizes="100vw"
            className="-z-10 object-cover object-center"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-deep via-deep/90 to-deep/45" />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-deep via-deep/50 to-deep/70" />
        </>
      )}

      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-16 -right-16 h-72 w-72 rounded-full bg-gold/10 blur-3xl animate-float-soft" />
        {/* Without a photograph the corner would read as empty, so the emblem
            fills it. With one, a second brand shape only muddies the picture. */}
        {!photo && (
          <Image
            src={brand.markLight}
            alt=""
            aria-hidden="true"
            width={420}
            height={420}
            sizes="420px"
            className="absolute -bottom-16 -right-10 hidden w-105 opacity-[0.07] md:block"
          />
        )}
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-gold">{eyebrow}</p>
          <h1 className="font-serif text-4xl font-semibold leading-tight md:text-5xl">{title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-cream/80">{description}</p>
          {children}
        </Reveal>
      </div>
    </section>
  );
}
