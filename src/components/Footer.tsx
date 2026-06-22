import Link from "next/link";

const quickLinks = [
  { href: "/services", label: "Our Services" },
  { href: "/pricing", label: "Pricing & Plans" },
  { href: "/repatriation", label: "Repatriation" },
  { href: "/about", label: "About Kupuma" },
  { href: "/contact", label: "Contact Us" },
];

const services = [
  "Documentation Assistance",
  "Removal & Storage",
  "Embalming",
  "Cremation",
  "Washing & Dressing",
  "Coffin & Casket Selection",
];

export default function Footer() {
  return (
    <footer className="relative bg-deep text-cream/80">
      <div className="absolute -top-px inset-x-0 text-cream" aria-hidden="true">
        <svg viewBox="0 0 1440 60" fill="none" className="w-full h-10 md:h-14" preserveAspectRatio="none">
          <path
            d="M0 32C240 64 480 0 720 16C960 32 1200 64 1440 24V60H0V32Z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-3xl text-cream">Kupuma</span>
              <span className="text-[10px] uppercase tracking-[0.35em] text-gold">Rest from Work</span>
            </div>
            <p className="text-sm leading-relaxed mt-4 max-w-sm text-cream/70">
              Gentle, dignified funeral care for families across the Western Cape — and a steady hand for
              repatriation across South Africa and the SADC region. Whether or not there is a policy in place,
              we are here to help you carry this.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-xs text-cream/70">
              <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              Available 24 hours, every day
            </div>
          </div>

          <div>
            <h3 className="text-cream font-semibold mb-4 text-xs uppercase tracking-widest">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-cream font-semibold mb-4 text-xs uppercase tracking-widest">What We Help With</h3>
            <ul className="space-y-2.5 text-sm text-cream/70">
              {services.map((s) => (
                <li key={s} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 flex-shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-cream/50">
          <p>© {new Date().getFullYear()} Kupuma Funeral &amp; Repatriation Care. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Serving the Western Cape, with repatriation across South Africa &amp; SADC nations
          </p>
        </div>

        <div className="text-center text-[11px] text-cream/40 mt-6">
          Developed and maintained by{" "}
          <a
            href="https://tishbitedigital.co.za"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-sm font-semibold text-gold animate-gentle-pulse transition-all duration-300 hover:scale-110 hover:text-gold-light hover:drop-shadow-[0_0_6px_rgba(200,154,77,0.5)]"
          >
            Tishbite Digital
          </a>
        </div>
      </div>
    </footer>
  );
}
