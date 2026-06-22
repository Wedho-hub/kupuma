import type { ReactNode } from "react";
import Reveal from "./Reveal";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}

export default function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="relative bg-deep text-cream overflow-hidden pt-36 pb-20 md:pt-44 md:pb-24">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-16 -right-16 w-72 h-72 rounded-full bg-gold/10 blur-3xl animate-float-soft" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-gold font-semibold text-xs uppercase tracking-[0.3em] mb-4">{eyebrow}</p>
          <h1 className="font-serif text-4xl md:text-5xl font-semibold leading-tight">{title}</h1>
          <p className="text-cream/75 text-lg leading-relaxed mt-5">{description}</p>
          {children}
        </Reveal>
      </div>
    </section>
  );
}
