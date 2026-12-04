/** Shared admin and facility scope shown on the services overview. */
export const servicesManage = [
  {
    title: "Admin management",
    items: [
      "Resident communication support",
      "Documentation and vendor contracts",
      "Compliance and regulatory support",
      "Committee and developer coordination",
      "Escalation handling and follow-ups",
      "Meeting and record management",
      "Structured reporting",
    ],
  },
  {
    title: "Facility management",
    items: [
      "Security and access management",
      "Housekeeping supervision",
      "Technical maintenance scheduling",
      "AMC and service contract tracking",
      "Common area inspections and upkeep",
      "Vendor supervision and accountability",
      "Preventive maintenance planning",
    ],
  },
] as [
  { title: string; items: string[] },
  { title: string; items: string[] },
];

/** Side-by-side comparison of the two services. Wording follows the societies and developers decks. */
export const compareRows = [
  {
    label: "Best for",
    societies: "Committees that want structured, accountable day-to-day management.",
    developers: "Developers who want the building operationally ready before possession.",
  },
  {
    label: "How it runs",
    societies: "Ongoing, with one dedicated property manager.",
    developers: "From pre-possession readiness through to handover.",
  },
  {
    label: "Main focus",
    societies: "Facility, administration, vendors and the resident experience.",
    developers: "Technical and soft services, AMC and finance, compliance.",
  },
  {
    label: "You also get",
    societies: "Bye-law consultancy and society initial set-up support.",
    developers: "A clean, documented handover to the society.",
  },
] as const;
