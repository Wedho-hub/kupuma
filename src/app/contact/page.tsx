import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { LogoMark } from "@/components/Logo";
import { van } from "@/lib/media";

export const metadata: Metadata = {
  title: "Contact Kupuma | 24/7 Funeral & Repatriation Support",
  description:
    "Reach Kupuma any hour of day or night. Urgent assistance, general enquiries, pricing questions, and repatriation planning across the Western Cape and SADC.",
};

const contactInfo = [
  { icon: "📞", label: "24/7 Helpline", value: "+27 66 527 0857", href: "tel:+27665270857" },
  { icon: "💬", label: "WhatsApp", value: "+27 66 527 0857", href: "https://wa.me/27665270857" },
  { icon: "📧", label: "Email", value: "care@kupuma.co.za", href: "mailto:care@kupuma.co.za" },
  { icon: "📍", label: "Based In", value: "Western Cape, South Africa", href: null },
];

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const initialKind = params.type === "urgent" ? "urgent" : "general";

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="We Are Here, Day or Night"
        description="There is no wrong way to reach out. Whether this is an emergency or you are planning ahead, we will meet you where you are."
        photo={van}
      />

      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <Reveal className="space-y-6">
              <h2 className="font-serif text-2xl font-semibold text-deep">Reach Us Directly</h2>
              <div className="space-y-4">
                {contactInfo.map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-lg bg-deep/5 flex items-center justify-center text-xl flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs text-ink/40 font-semibold uppercase tracking-widest">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.href.startsWith("http") ? "_blank" : undefined}
                          rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="text-deep font-medium hover:text-gold transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-deep font-medium">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-deep rounded-2xl p-6 text-cream mt-6">
                <p className="mb-1.5 flex items-center gap-2.5 font-semibold">
                  <LogoMark tone="light" className="h-7 w-7" sizes="28px" />
                  A Gentle Reminder
                </p>
                <p className="text-cream/70 text-sm leading-relaxed">
                  You do not need to have all the answers before you call. We will ask the right questions and
                  guide you, one step at a time.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-deep/10 p-8 md:p-10">
              <ContactForm initialKind={initialKind} />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
