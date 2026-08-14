import Image from "next/image";
import { brand } from "@/lib/media";

interface LogoMarkProps {
  /**
   * "dark" = navy ink, for cream backgrounds. "light" = reversed to cream, for
   * the deep navy. "auto" renders both and cross-fades on the nearest
   * `group/logo` ancestor's `data-tone`, so a scroll-reactive header swaps
   * without ever re-fetching an image.
   */
  tone?: "dark" | "light" | "auto";
  /** Sets the box — pass height and width utilities. */
  className?: string;
  sizes?: string;
  priority?: boolean;
}

export function LogoMark({
  tone = "dark",
  className = "h-11 w-11",
  sizes = "48px",
  priority = false,
}: LogoMarkProps) {
  const common = {
    fill: true,
    sizes,
    loading: priority ? ("eager" as const) : ("lazy" as const),
  };
  const alt = "Kupuma Funeral Services emblem — a dove rising from a lotus";

  // `fill` needs a positioned parent, but Tailwind emits `relative` after
  // `absolute`, so a hardcoded `relative` would silently beat a caller's
  // `absolute` and drop watermarks back into the flow. Only add it when the
  // caller hasn't positioned the box themselves.
  const positioned = /\b(absolute|fixed|sticky)\b/.test(className);

  return (
    <span className={`${positioned ? "" : "relative"} inline-block shrink-0 ${className}`}>
      {tone === "auto" ? (
        <>
          <Image
            {...common}
            src={brand.markLight}
            alt={alt}
            className="object-contain transition-opacity duration-500 group-data-[tone=dark]/logo:opacity-0"
          />
          <Image
            {...common}
            src={brand.mark}
            alt=""
            aria-hidden="true"
            className="object-contain opacity-0 transition-opacity duration-500 group-data-[tone=dark]/logo:opacity-100"
          />
        </>
      ) : (
        <Image
          {...common}
          src={tone === "light" ? brand.markLight : brand.mark}
          alt={alt}
          className="object-contain"
        />
      )}
    </span>
  );
}

interface LogoLockupProps {
  tone?: "dark" | "light";
  width?: number;
  className?: string;
}

/** The full circular lockup: emblem, KUPUMA, and FUNERAL SERVICES. */
export function LogoLockup({ tone = "dark", width = 200, className = "" }: LogoLockupProps) {
  const src = tone === "light" ? brand.lockupLight : brand.lockup;
  return (
    <Image
      src={src}
      alt="Kupuma Funeral Services"
      width={width}
      height={Math.round((width * src.height) / src.width)}
      sizes={`${width}px`}
      className={`h-auto ${className}`}
    />
  );
}
