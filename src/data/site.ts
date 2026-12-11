/** Company-wide facts. Edit here and every page updates. */
export const site = {
  name: "Asset Core",
  fullName: "Asset Core Property Management",
  tagline: "Integral Property Management",
  description:
    "Integrated facility management for housing societies, developers and commercial properties in Pune.",
  /** Public address of the site. Set NEXT_PUBLIC_SITE_URL in production; the fallback is only for local work. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://assetcore-one.vercel.app",
  city: "Pune",
  region: "Maharashtra",
  // Empty values are hidden on the site.
  contact: {
    /** Primary number in dialling form: used for tel: links and structured data. */
    phone: "+919970182919",
    email: "",
    address: "",
    /** The two people clients can call, shown in the footer and on the Contact page. */
    people: [
      { name: "Pratap Gujar", phone: "+919970182919", display: "+91 99701 82919" },
      { name: "Swapnil Bora", phone: "+919890029291", display: "+91 98900 29291" },
    ],
  },
  /** One label for every "contact us" action across the site. */
  ctaLabel: "Book a consultation",
  /** The consultation button opens WhatsApp with the primary number (digits only for wa.me). */
  ctaHref:
    "https://wa.me/919970182919?text=" +
    encodeURIComponent("Hello Asset Core, I would like to book a consultation."),
} as const;
