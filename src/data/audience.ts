export type Audience = {
  id: string;
  label: string;
  /** Headline line from the matching deck. */
  tagline: string;
  body: string;
  /** Support offered, from the "Our support" pages of the decks. */
  points: string[];
  href: string;
  cta: string;
  image: string;
  alt: string;
};

export const audiences: Audience[] = [
  {
    id: "societies",
    label: "Housing societies",
    tagline: "Effortless management. Better community living.",
    body: "Ongoing management so your committee can focus on the community, not the paperwork.",
    points: [
      "One-stop solution for facility, administration and vendors",
      "Dedicated property manager",
      "Bye-law consultancy",
      "Vendor management and escalation",
      "Administrative system and reporting",
      "Society initial set-up support",
    ],
    href: "/services/societies",
    cta: "Society services",
    image: "/images/community.jpg",
    alt: "Residents enjoying a well-managed community lawn",
  },
  {
    id: "developers",
    label: "Developers",
    tagline: "Effortless handover. Reliable operations.",
    body: "Pre-possession readiness and a clean handover, so residents move into a building that works.",
    points: [
      "Pre-possession maintenance and readiness",
      "Technical and soft services to a schedule",
      "Dedicated property manager on your site",
      "Financial and AMC management",
      "Security, housekeeping and technical maintenance",
      "Clean, documented handover to the society",
    ],
    href: "/services/developers",
    cta: "Developer services",
    image: "/images/hero-towers.jpg",
    alt: "New residential towers ready for possession",
  },
];
