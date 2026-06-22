import Reveal from "./Reveal";

// Placeholder quotes for layout purposes — replace with real, consented family testimonials before launch.
const testimonials = [
  {
    quote:
      "When we lost my father, we had no idea where to start. The Kupuma team handled everything with such gentleness — we could just focus on being a family.",
    name: "Thandiwe M.",
    context: "Cape Town",
  },
  {
    quote:
      "My brother passed away while working in Cape Town and we needed him brought home to Malawi. They guided us through every document and border step.",
    name: "Joseph B.",
    context: "Cross-border repatriation",
  },
  {
    quote:
      "There was no funeral policy and we were panicking about cost. They worked out a payment plan with us and never once made us feel judged.",
    name: "Nomvula K.",
    context: "Khayelitsha",
  },
];

export default function Testimonials() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {testimonials.map((t, i) => (
        <Reveal key={t.name} delay={i * 0.1}>
          <div className="bg-white rounded-2xl p-7 h-full border border-deep/10 shadow-sm">
            <div className="flex gap-1 text-gold mb-4" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, idx) => (
                <span key={idx}>★</span>
              ))}
            </div>
            <p className="text-ink/70 text-sm leading-relaxed italic">&ldquo;{t.quote}&rdquo;</p>
            <div className="mt-5 pt-4 border-t border-deep/10">
              <p className="text-deep font-semibold text-sm">{t.name}</p>
              <p className="text-ink/50 text-xs">{t.context}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
