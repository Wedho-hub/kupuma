import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { LogoLockup } from "@/components/Logo";
import { hearse } from "@/lib/media";

export const metadata: Metadata = {
  title: "About Kupuma | Compassionate Funeral & Repatriation Care",
  description:
    "Kupuma means 'to rest from work' in Chewa. Learn about our mission to support Western Cape families through loss, with or without funeral cover.",
};

const values = [
  { icon: "🤲", title: "Dignity First", description: "Every decision is measured against one question: would this honour the person we are caring for?" },
  { icon: "💬", title: "Plain Language", description: "No jargon, no confusing forms left unexplained. We talk to you the way we would want to be spoken to." },
  { icon: "🧭", title: "Steady Guidance", description: "Grief clouds judgement. We carry the logistics so your family can focus on each other." },
  { icon: "🌍", title: "Borderless Care", description: "Distance and documentation should never be what stands between a family and a proper farewell." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Why We Built Kupuma"
        description="Kupuma is a Chewa word meaning 'to rest from work.' It is also a promise — that when you are carrying the heaviest thing a person can carry, we will carry the rest."
        photo={hearse}
      />

      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <Reveal>
              <h2 className="font-serif text-3xl font-semibold text-deep mb-6">Our Story</h2>
              <div className="space-y-4 text-ink/65 leading-relaxed">
                <p>
                  Kupuma began with a simple, painful observation: across the Western Cape, too many families face
                  the loss of a loved one with no funeral policy, no savings set aside, and nowhere clear to turn.
                  Many are migrant workers and their families, separated by provincial or national borders from
                  the place they call home.
                </p>
                <p>
                  We built Kupuma to meet that moment without judgement — to combine practical, professional
                  funeral care with genuine flexibility. Whether you need help with a single document, a full
                  service, or a cross-border journey home, our door is open and our phone is answered.
                </p>
                <p>
                  Our name reflects what we hope to give every family: a chance, finally, to rest from the work of
                  grief — even if only for a moment.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="rounded-3xl bg-deep p-10 text-center text-cream md:p-12">
                <LogoLockup tone="light" width={240} className="mx-auto" />
                <p className="text-gold text-sm uppercase tracking-[0.3em] mt-6">to rest from work</p>
                <p className="text-cream/60 text-sm mt-6 leading-relaxed">
                  A Chewa phrase carried into a promise — for every family we serve in the Western Cape and across
                  the SADC region.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#f4ead8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What We Stand For"
            title="The Values Behind Every Call"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="bg-white border border-deep/10 rounded-2xl p-7 text-center h-full hover:border-gold hover:shadow-md transition-all duration-300">
                  <div className="text-4xl mb-4">{v.icon}</div>
                  <h3 className="font-serif font-semibold text-deep text-lg mb-2">{v.title}</h3>
                  <p className="text-ink/60 text-sm leading-relaxed">{v.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-cream">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <SectionHeading
              eyebrow="Who We Serve"
              title="Homeowners, Families, and Communities"
              description="From a single household in Khayelitsha to a family separated by the Beitbridge border, our work is the same — clear guidance, fair pricing, and steady hands."
            />
            <div className="flex flex-wrap justify-center gap-3">
              {["Homeowners & Families", "Domestic Workers & Their Families", "Migrant Workers Far From Home", "Community & Church Groups", "Subcontracted Funeral Partners"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="bg-deep/5 border border-deep/10 text-deep text-sm px-5 py-2 rounded-full"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 bg-deep text-cream">
        <Reveal className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl font-semibold mb-4">Let Us Carry This With You</h2>
          <p className="text-cream/70 mb-8 leading-relaxed">
            However your story looks, we are ready to listen and help you find a way forward.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-gold hover:bg-gold-light text-deep font-bold px-10 py-4 rounded-full transition-colors duration-300 text-lg"
          >
            Get in Touch
          </Link>
        </Reveal>
      </section>
    </>
  );
}
