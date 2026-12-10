/** Company-wide facts. Edit here and every page updates. */
export const site = {
  name: "Asset Core",
  fullName: "Asset Core Property Management",
  tagline: "Integral Property Management",
  description:
    "Integrated facility management for housing societies, developers and commercial properties in Pune.",
  /** Public address of the site. Set NEXT_PUBLIC_SITE_URL in production; the fallback is only for local work. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://core-one.vercel.app",
  city: "Pune",
  region: "Maharashtra",
  // TODO: add real contact details. Empty values are hidden on the site.
  contact: {
    phone: "",
    email: "",
    address: "",
  },
  /** One label for every "contact us" action across the site. */
  ctaLabel: "Book a consultation",
  ctaHref: "/contact",
} as const;
