import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import PricingCard from "@/components/PricingCard";
import Reveal from "@/components/Reveal";
import { LogoMark } from "@/components/Logo";
import { storage } from "@/lib/media";

export const metadata: Metadata = {
  title: "Pricing & Flexible Plans | Kupuma",
  description:
    "Transparent funeral service packages, a-la-carte pricing, and flexible payment plans for families without a funeral policy.",
};

const addOns = [
  { item: "Documentation Assistance", price: "From R650" },
  { item: "Removal (within metro)", price: "From R1,200" },
  { item: "Extra Mortuary Storage (per day)", price: "From R150 / day" },
  { item: "Embalming", price: "From R2,800" },
  { item: "Cremation (service + crematorium fee)", price: "From R4,500" },
  { item: "Washing & Dressing", price: "From R450" },
  { item: "Coffin Upgrade — Bronze / Silver / Gold", price: "R1,500 / R3,500 / R7,000" },
  { item: "Long-Distance Repatriation (within SA)", price: "From R3,500" },
  { item: "SADC Cross-Border Repatriation", price: "Custom quote" },
];

const planSteps = [
  { step: "1", title: "We Begin Immediately", description: "A small deposit secures removal and storage right away — your loved one is cared for while we sort out the rest." },
  { step: "2", title: "Choose What Fits", description: "We agree on a realistic total based on the services you actually need, in writing, with nothing hidden." },
  { step: "3", title: "Pay Over Time", description: "Spread the balance over 3, 6, or 12 months with a plan sized to your household income." },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Honest Pricing, Built to Flex"
        description="Every family's situation is different. These packages are a starting point — we will always work with you to find a fair way forward."
        photo={storage}
      />

      {/* Packages */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Packages"
            title="Three Starting Points"
            description="Indicative pricing — your final quote is confirmed in writing within 2 hours of your enquiry, with no hidden costs."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <PricingCard
              name="Dignified Farewell"
              price="R 8,900"
              description="A respectful, complete essential service for families who need simplicity."
              features={["Removal & mortuary storage (up to 7 days)", "Basic documentation assistance", "Washing & dressing", "Standard coffin", "Local transport to service"]}
            />
            <PricingCard
              name="Complete Care"
              price="R 16,500"
              description="Our most chosen package — fuller service with embalming included."
              features={["Everything in Dignified Farewell", "Embalming", "Choice of coffin upgrade", "Extended storage (up to 14 days)", "Full documentation handling", "Family liaison support"]}
              featured
              delay={0.1}
            />
            <PricingCard
              name="Full Service & Repatriation"
              price="R 28,000"
              description="Complete care plus long-distance or cross-border repatriation."
              features={["Everything in Complete Care", "Long-distance repatriation within SA", "SADC cross-border coordination", "Premium casket options", "Dedicated case manager"]}
              delay={0.2}
            />
          </div>
        </div>
      </section>

      {/* A la carte */}
      <section className="py-24 bg-[#f4ead8]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Build Your Own"
            title="A La Carte Services"
            description="Prefer to choose individual services? Here is our indicative price list."
          />
          <Reveal className="bg-white rounded-2xl border border-deep/10 shadow-sm overflow-hidden">
            {addOns.map((row, i) => (
              <div
                key={row.item}
                className={`flex items-center justify-between px-6 sm:px-8 py-4 ${
                  i !== addOns.length - 1 ? "border-b border-deep/8" : ""
                }`}
              >
                <span className="text-ink/80 text-sm sm:text-base">{row.item}</span>
                <span className="font-serif font-semibold text-deep whitespace-nowrap ml-4">{row.price}</span>
              </div>
            ))}
          </Reveal>
          <p className="text-center text-ink/50 text-xs mt-5">
            SADC repatriation pricing depends on destination country, documentation, and transport method — we
            provide a custom written quote before any commitment.
          </p>
        </div>
      </section>

      {/* No policy plan */}
      <section id="no-policy" className="py-24 bg-deep text-cream scroll-mt-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <LogoMark tone="light" className="mx-auto h-14 w-14" sizes="56px" />
            <h2 className="font-serif text-3xl md:text-4xl font-semibold mt-5">
              No Funeral Policy? Here Is How We Make It Work.
            </h2>
            <p className="text-cream/70 mt-5 max-w-2xl mx-auto leading-relaxed">
              Most families who call us in a crisis never had funeral cover — and that is exactly the moment we
              are built for. Care begins before money is discussed in detail.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14">
            {planSteps.map((s, i) => (
              <Reveal key={s.step} delay={i * 0.12}>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-7 h-full">
                  <div className="w-12 h-12 rounded-full bg-gold text-deep font-serif font-bold text-lg flex items-center justify-center mx-auto mb-5">
                    {s.step}
                  </div>
                  <h3 className="font-serif font-semibold text-lg mb-2">{s.title}</h3>
                  <p className="text-cream/65 text-sm leading-relaxed">{s.description}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3} className="mt-12">
            <Link
              href="/contact?type=urgent"
              className="inline-block bg-gold hover:bg-gold-light text-deep font-bold px-10 py-4 rounded-full transition-colors duration-300 text-lg"
            >
              Start With a Deposit Plan
            </Link>
            <p className="text-cream/50 text-xs mt-4">
              No interest on plans under 6 months. Reduced-rate community support available — just ask.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
