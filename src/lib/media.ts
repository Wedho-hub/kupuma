import type { StaticImageData } from "next/image";

import vanImg from "../../public/assets/transport.png";
import trailerImg from "../../public/assets/trailerTransport.png";
import hearseImg from "../../public/assets/rangeRoverHearse.jpeg";
import storageImg from "../../public/assets/storage.webp";
import lockupImg from "../../public/assets/logo-lockup.png";
import lockupLightImg from "../../public/assets/logo-lockup-light.png";
import markImg from "../../public/assets/logo-mark.png";
import markLightImg from "../../public/assets/logo-mark-light.png";

/**
 * Static imports so every photo ships with an automatic blur placeholder —
 * the images fade up from their own colours instead of popping in white.
 */
export interface Photo {
  image: StaticImageData;
  alt: string;
  eyebrow: string;
  /** One line, for tight cards. */
  short: string;
  caption: string;
}

export const van: Photo = {
  image: vanImg,
  alt: "The branded Kupuma Toyota Quantum, wrapped in the gold lotus pattern, parked and ready for a call-out",
  eyebrow: "Removal & Transport",
  short: "On call, day and night.",
  caption: "Our branded fleet, ready around the clock for removals and local transfers.",
};

export const trailer: Photo = {
  image: trailerImg,
  alt: "A Kupuma Toyota Quantum coupled to a branded Kupuma equipment trailer for long-distance journeys",
  eyebrow: "Long-Distance",
  short: "Equipped for the long road.",
  caption: "Coupled and provisioned for cross-province and cross-border journeys home.",
};

export const hearse: Photo = {
  image: hearseImg,
  alt: "The Kupuma Range Rover hearse with its gullwing doors raised, prepared for a funeral procession",
  eyebrow: "Our Hearse",
  short: "For the final journey.",
  caption: "A dignified hearse that honours your loved one on the last journey they take.",
};

export const storage: Photo = {
  image: storageImg,
  alt: "The Kupuma mortuary facility, with stainless steel refrigerated chambers and a preparation trolley",
  eyebrow: "Mortuary Facility",
  short: "Secure and monitored.",
  caption: "Temperature-controlled storage, monitored around the clock, for as long as you need.",
};

/** Everything we can show a family, in the order we'd walk them through it. */
export const gallery: Photo[] = [van, trailer, hearse, storage];

export const brand = {
  lockup: lockupImg,
  lockupLight: lockupLightImg,
  mark: markImg,
  markLight: markLightImg,
} as const;
