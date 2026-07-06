import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Our Services | Kupuma",
  description:
    "Documentation assistance, removal & storage, embalming, cremation, washing & dressing, coffin and casket selection, and repatriation services from Kupuma.",
};

const serviceDetails = [
  {
    icon: "📋",
    title: "Documentation Assistance",
    description:
      "Losing someone comes with a wall of paperwork at the worst possible time. We help families complete and submit death notifications, BI-1663 forms, burial orders, and any permits required by home affairs, police, or medical authorities — explained in plain language, with no step skipped.",
  },
  {
    icon: "🚐",
    title: "Removal & Storage",
    description:
      "A respectful, prompt collection of your loved one from home, hospital, or place of passing, day or night. We provide secure, temperature-controlled mortuary storage for as long as your family needs to make arrangements.",
  },
  {
    icon: "🕊️",
    title: "Embalming",
    description:
      "Our embalming is carried out with strict hygiene and care standards, preserving dignity for viewings, extended storage, or repatriation. We talk you through whether embalming is needed for your specific circumstances and destination.",
  },
  {
    icon: "🔥",
    title: "Cremation",
    description:
      "We coordinate the full cremation process with registered crematoria, manage the required permissions, and return ashes to the family in an urn of your choosing, with guidance on memorial options.",
  },
  {
    icon: "🛁",
    title: "Washing & Dressing",
    description:
      "Gentle, culturally and religiously respectful washing and dressing of your loved one, performed with privacy and care, in line with your family's traditions and wishes.",
  },
  {
    icon: "⚰️",
    title: "Coffin & Casket Selection",
    description:
      "A range of coffins and caskets from simple cloth-covered chipboard to solid wood and finished caskets — so every family can choose something fitting, at a price that respects their budget.",
  },
  {
    icon: "✈️",
    title: "Long-Distance Repatriation",
    description:
      "When your loved one needs to travel home to another province, we arrange compliant transport, all required permits, and coordination with receiving funeral homes — so the journey is seamless.",
  },
  {
    icon: "🌍",
    title: "SADC Cross-Border Repatriation",
    description:
      "We manage the full cross-border process — consular documentation, customs clearance, embalming certificates, and transport — for repatriation to Zimbabwe, Malawi, Mozambique, Zambia, Namibia, Botswana, Lesotho, and eSwatini.",
  },
];

const steps = [
  { step: "01", title: "You Call", description: "Reach us any hour of day or night. We listen first, and gently guide you through what happens next." },
  { step: "02", title: "We Coordinate", description: "Removal, documentation, and storage begin immediately, while we discuss your wishes and budget." },
  { step: "03", title: "You Choose", description: "Select a package or build your own — coffin, service type, and repatriation needs, all explained clearly." },
  { step: "04", title: "We Carry It Through", description: "From embalming to the final journey home, we manage every detail until your family can rest." },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Every Service, Explained With Care"
        description="We support homeowners and families across the Western Cape with the full journey of saying goodbye — locally, and across SADC borders."
      />

      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {serviceDetails.map((service, i) => (
            <Reveal key={service.title} delay={Math.min(i * 0.05, 0.3)}>
              <div className="flex flex-col sm:flex-row gap-6 bg-white border border-deep/10 rounded-2xl p-7 sm:p-8 hover:border-gold hover:shadow-md transition-all duration-300">
                <div className="w-16 h-16 rounded-xl bg-deep/5 flex items-center justify-center text-3xl flex-shrink-0">
                  {service.icon}
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-deep mb-2">{service.title}</h3>
                  <p className="text-ink/65 leading-relaxed">{service.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-24 bg-[#f4ead8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What Happens Next"
            title="A Clear Path, From First Call to Final Farewell"
            description="You will never be left wondering what comes next."
          />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((item, i) => (
              <Reveal key={item.step} delay={i * 0.1}>
                <div className="text-center">
                  <div className="w-14 h-14 rounded-full bg-deep text-gold font-serif font-semibold text-lg flex items-center justify-center mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-serif font-semibold text-deep text-lg mb-2">{item.title}</h3>
                  <p className="text-ink/60 text-sm leading-relaxed">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Behind the Scenes"
            title="The Vehicles & Facility Your Loved One Is Entrusted To"
            description="Removal, storage, and transport are carried out with real, well-maintained vehicles and a secure, monitored facility."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Reveal>
              <div className="relative aspect-4/3 rounded-2xl overflow-hidden border border-deep/10">
                <Image
                  src="/assets/toyotaQuantam.jpeg"
                  alt="Kupuma transport vehicle used for removal and repatriation"
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-deep/70 via-deep/0 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-cream">
                  <p className="text-gold text-xs font-semibold uppercase tracking-widest">Removal & Transport</p>
                  <p className="text-sm mt-1">Prompt, respectful collection, any hour of the day.</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="relative aspect-4/3 rounded-2xl overflow-hidden border border-deep/10">
                <Image
                  src="/assets/storage.webp"
                  alt="Secure, temperature-controlled mortuary storage facility"
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-deep/70 via-deep/0 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-cream">
                  <p className="text-gold text-xs font-semibold uppercase tracking-widest">Mortuary Storage</p>
                  <p className="text-sm mt-1">Secure, temperature-controlled, and monitored around the clock.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-20 bg-deep text-cream">
        <Reveal className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl font-semibold mb-4">Not Sure Exactly What You Need?</h2>
          <p className="text-cream/70 mb-8 leading-relaxed">
            That is completely normal. Call us and describe your situation — we will recommend the right services
            and a fair price, with no pressure.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-gold hover:bg-gold-light text-deep font-bold px-10 py-4 rounded-full transition-colors duration-300 text-lg"
          >
            Speak to Our Team
          </Link>
        </Reveal>
      </section>
    </>
  );
}
