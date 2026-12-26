/**
 * @file demo-images.ts
 * @module lib
 * @description Central demo image URLs (Unsplash) for landing, search, property detail,
 *   plus marketing hero / CTA / tool-hero imagery. Only uses known-good Unsplash IDs
 *   so the demo never shows broken images; team/testimonial avatars render as
 *   initials bubbles in their own components instead.
 * @author BharatERP
 * @created 2025-03-11
 */

const U = (id: string, w = 800) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

/** Verified-stable Unsplash IDs (reused across the app) */
const IMG = {
  mumbai: "1600596542815-ffad4c1539a9",
  bangalore: "1600585154340-be6161a56a0c",
  delhi: "1600566753190-17f0baa2a6a3",
  hyderabad: "1600602642379-5bca7a0f2b19",
  pune: "1600573472550-8098d35cbfb7",
  chennai: "1600585152220-90363fe7e115",
  loft: "1600585154520-5d685b793eec",
  skyline: "1600566753086-00f18fb6b3ea",
} as const;

export const DEMO_IMAGES = {
  cities: {
    Mumbai: U(IMG.mumbai),
    Bangalore: U(IMG.bangalore),
    "Delhi NCR": U(IMG.delhi),
    Hyderabad: U(IMG.hyderabad),
    Pune: U(IMG.pune),
    Chennai: U(IMG.chennai),
  },
  /** Larger marketing visuals used in hero backgrounds, CTA, page-hero right slots */
  marketing: {
    heroVisual: U(IMG.mumbai, 1600),
    heroStack: [
      U(IMG.loft, 500),
      U(IMG.hyderabad, 500),
      U(IMG.skyline, 500),
    ],
    ctaBackground: U(IMG.bangalore, 1600),
    aboutHero: U(IMG.delhi, 1600),
    postHero: U(IMG.skyline, 1400),
    legalHero: U(IMG.loft, 900),
    neighbourhoodHero: U(IMG.pune, 900),
    forecastHero: U(IMG.hyderabad, 900),
    emiHero: U(IMG.chennai, 900),
  },
  /** Per-feature preview images for the "Why Konkreet" section */
  features: {
    conversationalAI: U(IMG.bangalore, 700),
    priceIntelligence: U(IMG.mumbai, 700),
    neighbourhoodAI: U(IMG.pune, 700),
    priceForecasting: U(IMG.hyderabad, 700),
    negotiationCoach: U(IMG.skyline, 700),
    legalShield: U(IMG.loft, 700),
  },
  properties: {
    "sobha-city-vista": {
      cover: U(IMG.mumbai),
      gallery: [U(IMG.bangalore), U(IMG.hyderabad)],
    },
    "dlf-mypad": {
      cover: U(IMG.delhi),
      gallery: [U(IMG.pune), U(IMG.loft)],
    },
    "m3m-golf-hills": {
      cover: U(IMG.bangalore),
      gallery: [U(IMG.skyline), U(IMG.chennai)],
    },
    "prestige-sunrise-park": {
      cover: U(IMG.hyderabad),
      gallery: [U(IMG.pune), U(IMG.delhi)],
    },
    "brigade-cornerstone-utopia": {
      cover: U(IMG.skyline),
      gallery: [U(IMG.loft), U(IMG.mumbai)],
    },
    "godrej-meridian": {
      cover: U(IMG.chennai),
      gallery: [U(IMG.mumbai), U(IMG.bangalore)],
    },
  },
} as const;

export type CityName = keyof typeof DEMO_IMAGES.cities;
export type PropertyId = keyof typeof DEMO_IMAGES.properties;

/** Deterministic gradient for an initials-bubble avatar — used until real headshots exist. */
export function avatarGradient(seed: string): string {
  const PALETTE = [
    "linear-gradient(135deg,#00d4aa,#00a884)",
    "linear-gradient(135deg,#ff6b4a,#d84a28)",
    "linear-gradient(135deg,#f5c842,#d4a82e)",
    "linear-gradient(135deg,#4ade80,#2ecc71)",
    "linear-gradient(135deg,#6b7fff,#3b4fd9)",
    "linear-gradient(135deg,#d16bff,#9b3bd9)",
  ];
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return PALETTE[h % PALETTE.length];
}

export function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}
