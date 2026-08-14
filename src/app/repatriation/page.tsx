import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { trailer, van } from "@/lib/media";

export const metadata: Metadata = {
  title: "Repatriation Services | Kupuma",
  description:
    "Long-distance repatriation within South Africa and cross-border repatriation across SADC nations — Zimbabwe, Malawi, Mozambique, Zambia, Namibia, Botswana, Lesotho, and eSwatini.",
};

const corridors = [
  { country: "Zimbabwe", note: "Beitbridge border corridor" },
  { country: "Malawi", note: "Via Zimbabwe/Mozambique corridor" },
  { country: "Mozambique", note: "Lebombo / Komatipoort corridor" },
  { country: "Zambia", note: "Via Beitbridge / Kazungula" },
  { country: "Namibia", note: "Vioolsdrif border corridor" },
  { country: "Botswana", note: "Various northern crossings" },
  { country: "Lesotho", note: "Maseru Bridge corridor" },
  { country: "eSwatini", note: "Oshoek / Ngwenya corridor" },
];

const documents = [
  "Certified death certificate (BI-1663)",
  "Embalming certificate from a registered practitioner",
  "Police clearance / affidavit where required",
  "Consular or High Commission authorisation letter",
  "Customs and border transport permits",
  "Receiving funeral home confirmation in destination country",
];

const process = [
  { step: "01", title: "Confirm Destination", description: "We confirm the receiving family, funeral home, and exact destination, then map the required corridor and documents." },
  { step: "02", title: "Prepare & Embalm", description: "Embalming is carried out to the standard required for cross-border travel, with a certified embalming certificate issued." },
  { step: "03", title: "Documentation & Clearance", description: "We compile and submit all consular, police, and customs paperwork — liaising directly with relevant offices on your behalf." },
  { step: "04", title: "Safe Transport", description: "A dedicated, compliant vehicle transports your loved one across the border, with our team managing every checkpoint." },
  { step: "05", title: "Arrival & Handover", description: "We coordinate directly with the receiving funeral home so your family is met with care on the other side." },
];

export default function RepatriationPage() {
  return (
    <>
      <PageHero
        eyebrow="Repatriation"
        title="Bringing Your Loved One Home"
        description="Whether home is two provinces away or across a border, we manage the full journey — documentation, embalming, transport, and handover."
        photo={van}
      >
        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <Link
            href="/contact?type=urgent"
            className="bg-gold hover:bg-gold-light text-deep font-bold px-7 py-3.5 rounded-full text-center transition-colors duration-300"
          >
            Start a Repatriation Enquiry
          </Link>
        </div>
      </PageHero>

      {/* Within South Africa */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <Reveal>
              <p className="text-gold font-semibold text-xs uppercase tracking-[0.3em] mb-3">Within South Africa</p>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-deep mb-6">
                Long-Distance Repatriation
              </h2>
              <p className="text-ink/65 leading-relaxed mb-6">
                If your loved one needs to travel from the Western Cape to another province — or into the Western
                Cape from elsewhere in South Africa — we arrange compliant transport, provincial permits, and
                direct coordination with the receiving funeral home, so the family on the other end is ready and
                informed.
              </p>
              <ul className="space-y-3">
                {["Climate-controlled, compliant transport vehicles", "Coordination with receiving funeral homes nationwide", "Provincial permit handling included", "Real-time updates for the family"].map(
                  (point) => (
                    <li key={point} className="flex items-start gap-3 text-ink/75">
                      <span className="text-gold font-bold text-lg mt-0.5">✓</span>
                      <span>{point}</span>
                    </li>
                  )
                )}
              </ul>
            </Reveal>
            <Reveal delay={0.15}>
              {/* 5:4 is the photograph's native frame, so the trailer — the whole
                  point of the picture on this page — isn't cropped out */}
              <div className="relative aspect-5/4 overflow-hidden rounded-3xl border border-deep/10 shadow-lg">
                <Image
                  src={trailer.image}
                  alt={trailer.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-deep/85 via-deep/15 to-transparent" />
                <p className="absolute bottom-6 left-6 right-6 font-serif text-xl leading-relaxed text-cream">
                  &ldquo;Distance should never stand between a family and a proper goodbye.&rdquo;
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SADC corridor */}
      <section className="py-24 bg-deep text-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Across Borders"
            title="SADC Cross-Border Repatriation"
            description="We have experience moving through the major regional corridors. Every country has its own requirements — we know them, so you do not have to learn them in a moment of grief."
            light
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {corridors.map((c, i) => (
              <Reveal key={c.country} delay={(i % 4) * 0.08}>
                <div className="bg-white/5 border border-white/10 rounded-xl p-5 hover:border-gold transition-colors duration-300">
                  <h3 className="font-serif font-semibold text-lg text-gold">{c.country}</h3>
                  <p className="text-cream/60 text-sm mt-1">{c.note}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Documents needed */}
      <section className="py-24 bg-[#f4ead8]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What You'll Need"
            title="Documentation We Handle For You"
            description="Cross-border repatriation involves real paperwork — we prepare and submit it, and tell you exactly what we still need from you."
          />
          <Reveal>
            <div className="bg-white rounded-2xl border border-deep/10 shadow-sm p-8 sm:p-10">
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {documents.map((doc) => (
                  <li key={doc} className="flex items-start gap-3 text-ink/75 text-sm">
                    <span className="text-gold font-bold text-lg mt-0.5">✓</span>
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Our Process" title="From First Call to Final Arrival" />
          <div className="space-y-6 max-w-3xl mx-auto">
            {process.map((p, i) => (
              <Reveal key={p.step} delay={i * 0.08}>
                <div className="flex gap-6 items-start">
                  <div className="w-12 h-12 rounded-full bg-deep text-gold font-serif font-semibold flex items-center justify-center flex-shrink-0">
                    {p.step}
                  </div>
                  <div>
                    <h3 className="font-serif font-semibold text-deep text-lg mb-1">{p.title}</h3>
                    <p className="text-ink/60 text-sm leading-relaxed">{p.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gold">
        <Reveal className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-deep">
          <h2 className="font-serif text-3xl font-semibold mb-4">Need to Bring a Loved One Home?</h2>
          <p className="text-deep/80 mb-8 leading-relaxed">
            Tell us the destination and we will respond with a clear plan and a written quote — usually within
            two hours.
          </p>
          <Link
            href="/contact?type=urgent"
            className="inline-block bg-deep text-cream font-bold px-10 py-4 rounded-full hover:bg-deep-light transition-colors duration-300 text-lg"
          >
            Begin a Repatriation Enquiry
          </Link>
        </Reveal>
      </section>
    </>
  );
}
