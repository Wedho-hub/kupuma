import Image from "next/image";
import { hearse, storage, trailer, van } from "@/lib/media";
import Reveal from "./Reveal";

/**
 * An asymmetric gallery of the real vehicles and facility. The van leads
 * because it is the most recognisable thing a family sees arrive.
 */
const tiles = [
  { photo: van, span: "sm:col-span-2 lg:col-span-2 lg:row-span-2", sizes: "(min-width: 1024px) 50vw, 100vw" },
  { photo: trailer, span: "sm:col-span-2 lg:col-span-2", sizes: "(min-width: 1024px) 50vw, 100vw" },
  { photo: hearse, span: "sm:col-span-1 lg:col-span-1", sizes: "(min-width: 1024px) 25vw, 50vw" },
  { photo: storage, span: "sm:col-span-1 lg:col-span-1", sizes: "(min-width: 1024px) 25vw, 50vw" },
];

export default function FleetGallery() {
  return (
    <div className="grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[248px] lg:grid-cols-4">
      {tiles.map(({ photo, span, sizes }, i) => (
        <Reveal key={photo.eyebrow} delay={i * 0.08} className={span}>
          <figure className="group relative h-full w-full overflow-hidden rounded-2xl border border-deep/10 bg-deep shadow-sm transition-shadow duration-500 hover:shadow-xl">
            <Image
              src={photo.image}
              alt={photo.alt}
              fill
              placeholder="blur"
              sizes={sizes}
              className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]"
            />
            <div className="absolute inset-0 bg-linear-to-t from-deep via-deep/55 to-deep/5" />
            <figcaption className="absolute inset-x-0 bottom-0 p-5 text-cream">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">{photo.eyebrow}</p>
              <p className="mt-1.5 max-w-sm text-sm leading-snug text-cream/85">{photo.caption}</p>
            </figcaption>
            <span className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-gold/0 transition-all duration-500 group-hover:ring-gold/40" />
          </figure>
        </Reveal>
      ))}
    </div>
  );
}
