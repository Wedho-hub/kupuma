import Link from "next/link";
import Image from "next/image";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import PricingCard from "@/components/PricingCard";
import Testimonials from "@/components/Testimonials";
import Counter from "@/components/Counter";
import Reveal from "@/components/Reveal";

const services = [
  { icon: "📋", title: "Documentation Assistance", description: "We help you navigate death certificates, permits, and paperwork — explained simply, step by step." },
  { icon: "🚐", title: "Removal & Storage", description: "Respectful, prompt removal of your loved one and secure, dignified mortuary storage." },
  { icon: "🕊️", title: "Embalming", description: "Careful preservation, carried out with the highest standard of dignity and hygiene." },
  { icon: "🔥", title: "Cremation", description: "Coordinated cremation services with full guidance on the process and your choices." },
  { icon: "🛁", title: "Washing & Dressing", description: "Gentle, culturally respectful washing and dressing in preparation for viewing or burial." },
  { icon: "⚰️", title: "Coffin & Casket Selection", description: "A range of coffins and caskets to suit every budget, from simple to fully finished." },
  { icon: "✈️", title: "Long-Distance Repatriation", description: "Safe transport of your loved one anywhere within South Africa, fully coordinated." },
  { icon: "🌍", title: "SADC Repatriation", description: "Cross-border repatriation to Zimbabwe, Malawi, Mozambique, Zambia, and other SADC nations." },
];

const stats = [
  { value: 1200, suffix: "+", label: "Families Supported" },
  { value: 15, suffix: "+", label: "Years Combined Experience" },
  { value: 6, suffix: "", label: "SADC Countries Served" },
  { value: 24, suffix: "/7", label: "Always Available" },
];

const fleet = [
  {
    src: "/assets/rangeRoverHearse.jpeg",
    alt: "A dignified Kupuma hearse used for respectful final journeys",
    title: "Dignified Hearse Fleet",
    description: "Premium, well-presented vehicles that honour your loved one on their final journey.",
  },
  {
    src: "/assets/toyotaQuantam.jpeg",
    alt: "A Kupuma transport vehicle used for removals and repatriation",
    title: "Prompt, Professional Transport",
    description: "Reliable vehicles on call day and night for removal, local transfer, and repatriation.",
  },
  {
    src: "/assets/storage.webp",
    alt: "A secure, temperature-controlled mortuary storage facility",
    title: "Secure, Monitored Storage",
    description: "Clean, temperature-controlled storage for as long as your family needs.",
  },
];

const values = [
  "Treated with the same dignity we would want for our own family",
  "Transparent pricing with no hidden costs",
  "Experienced in cross-border SADC repatriation procedures",
  "Flexible support for families without funeral cover",
  "One point of contact from first call to final farewell",
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Trust stats */}
      <section className="bg-deep-light text-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-serif text-3xl md:text-4xl font-semibold text-gold">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-xs md:text-sm text-cream/70 mt-2 tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fleet & facilities */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="See For Yourself"
            title="Our Fleet & Facilities"
            description="Real vehicles and facilities we use every day — so you know exactly who is caring for your loved one."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {fleet.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.1}>
                <div className="bg-white border border-deep/10 rounded-2xl overflow-hidden hover:border-gold hover:shadow-md transition-all duration-300 h-full">
                  <div className="relative aspect-4/3">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif font-semibold text-deep text-lg mb-1.5">{item.title}</h3>
                    <p className="text-ink/60 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How We Help"
            title="Every Step, Carried With Care"
            description="From the first phone call to the final farewell, we manage every detail so your family can simply be present with each other."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <ServiceCard key={service.title} {...service} delay={(i % 4) * 0.08} />
            ))}
          </div>
          <Reveal className="text-center mt-12">
            <Link
              href="/services"
              className="inline-block border-2 border-deep text-deep hover:bg-deep hover:text-cream font-semibold px-8 py-3 rounded-full transition-colors duration-300"
            >
              Explore All Services
            </Link>
          </Reveal>
        </div>
      </section>

      {/* No policy reassurance */}
      <section className="relative py-24 bg-[#f4ead8] overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <Reveal>
            <span className="text-4xl">🤲</span>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-deep mt-5">
              No Funeral Policy? You Are Still Not Alone.
            </h2>
            <p className="text-ink/70 mt-5 max-w-2xl mx-auto leading-relaxed">
              Many of the families we support never had a policy in place — and that never stops us from helping.
              We offer a flexible deposit, instalment plans, and a clear, honest conversation about what is
              possible for your budget. You focus on your family. We will work out the rest with you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-9">
              <Link
                href="/pricing#no-policy"
                className="bg-deep hover:bg-deep-light text-cream font-semibold px-8 py-3.5 rounded-full transition-colors duration-300"
              >
                See Flexible Payment Options
              </Link>
              <Link
                href="/contact?type=urgent"
                className="border-2 border-deep text-deep hover:bg-deep hover:text-cream font-semibold px-8 py-3.5 rounded-full transition-colors duration-300"
              >
                Talk to Someone Now
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why families trust us */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <Reveal>
              <p className="text-gold font-semibold text-xs uppercase tracking-[0.3em] mb-3">Why Kupuma</p>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-deep mb-6">
                Steady Hands When You Need Them Most
              </h2>
              <p className="text-ink/60 leading-relaxed mb-8">
                Grief is heavy enough without having to chase paperwork, transport, or logistics. We built Kupuma
                so that every family in the Western Cape — and every family separated by a border — has someone
                steady to call.
              </p>
              <ul className="space-y-4">
                {values.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-ink/75">
                    <span className="text-gold font-bold text-lg mt-0.5">✓</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="bg-deep rounded-3xl p-10 md:p-12 text-cream">
                <div className="text-5xl mb-6">🕊️</div>
                <blockquote className="font-serif text-xl leading-relaxed">
                  &ldquo;Kupuma — to rest from work. Our promise is simple: let us carry the logistics, so you can
                  carry each other.&rdquo;
                </blockquote>
                <div className="mt-6 text-gold font-semibold text-sm tracking-wide">— The Kupuma Family</div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Repatriation teaser */}
      <section className="py-24 bg-deep text-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading
            eyebrow="Repatriation"
            title="Bringing Loved Ones Home, Wherever Home Is"
            description="We coordinate documentation, transport, and border procedures for repatriation within South Africa and across the SADC region."
            light
          />
          <Reveal className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            {["Zimbabwe", "Malawi", "Mozambique", "Zambia", "Namibia", "Botswana", "Lesotho", "eSwatini"].map(
              (country) => (
                <span
                  key={country}
                  className="bg-white/8 border border-white/15 text-cream/85 text-sm px-5 py-2 rounded-full hover:border-gold hover:text-gold transition-colors duration-300"
                >
                  {country}
                </span>
              )
            )}
          </Reveal>
          <Reveal delay={0.15} className="mt-10">
            <Link
              href="/repatriation"
              className="inline-block bg-gold hover:bg-gold-light text-deep font-bold px-8 py-3.5 rounded-full transition-colors duration-300"
            >
              Learn About Repatriation
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Families We've Walked With" title="Their Words, Not Ours" />
          <Testimonials />
        </div>
      </section>

      {/* Pricing teaser */}
      <section className="py-24 bg-[#f4ead8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Pricing"
            title="Clear Packages, No Surprises"
            description="Three starting points — every package can flex to your family's needs and budget."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <PricingCard
              name="Dignified Farewell"
              price="R 8,900"
              description="A respectful, complete essential service for families who need simplicity."
              features={["Removal & mortuary storage (up to 7 days)", "Basic documentation assistance", "Washing & dressing", "Standard coffin", "Local transport to service"]}
              delay={0}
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
          <Reveal className="text-center mt-12">
            <Link
              href="/pricing"
              className="inline-block border-2 border-deep text-deep hover:bg-deep hover:text-cream font-semibold px-8 py-3 rounded-full transition-colors duration-300"
            >
              See Full Pricing & Add-Ons
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gold">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-deep">
          <Reveal>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-4">We Are Here, Whenever You Call</h2>
            <p className="text-deep/80 text-lg mb-9 max-w-xl mx-auto">
              Whether this is happening right now, or you are planning ahead for peace of mind — reach out. There
              is no wrong time to ask for help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-deep text-cream font-bold px-10 py-4 rounded-full hover:bg-deep-light transition-colors duration-300 text-lg"
              >
                Contact Kupuma
              </Link>
              <Link
                href="tel:+27665270857"
                className="border-2 border-deep text-deep font-semibold px-10 py-4 rounded-full hover:bg-deep hover:text-cream transition-colors duration-300 text-lg"
              >
                Call 24/7 Helpline
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
