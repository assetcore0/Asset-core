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
