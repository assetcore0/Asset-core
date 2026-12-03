import {
  ClipboardText,
  Gauge,
  Receipt,
  ShieldCheck,
  UserCircle,
  Wrench,
} from "@phosphor-icons/react/ssr";
import type { Problem } from "@/components/sections/ProblemGrid";
import type { Feature } from "@/components/sections/FeatureGrid";
import type { Pillar } from "@/components/sections/PillarTiles";
import type { Step } from "@/components/sections/ProcessSteps";

export const developerProblems: Problem[] = [
  {
    title: "Vendor accountability",
    body: "Too many agencies and no single point of ownership. Things fall through exactly when deadlines are closest.",
  },
  {
    title: "Reporting gaps",
    body: "Site teams are winding down and you are deciding without clear information on what is actually ready.",
  },
  {
    title: "Resident pressure",
    body: "Residents call before keys are handed over. Without a buffer, every complaint lands on you.",
  },
  {
    title: "Operational costs",
    body: "Pre-possession operations are unavoidable. The question is whether they are planned, supervised and accounted for.",
  },
];

export const developerSupport: Feature[] = [
  {
    title: "Pre-possession maintenance",
    body: "Common areas, utilities, equipment and systems checked and prepared before possession begins.",
    icon: ShieldCheck,
  },
  {
    title: "Technical and soft services",
    body: "Lift checks, AMC coordination, plumbing, electrical, cleaning and waste, managed to a schedule.",
    icon: Wrench,
  },
  {
    title: "Dedicated property manager",
    body: "One accountable person on your site and one number to call. No chasing and no escalation lag.",
    icon: UserCircle,
  },
  {
    title: "Financial and AMC management",
    body: "Budget planning, AMC tracking, invoice verification and expense monitoring.",
    icon: Receipt,
  },
  {
    title: "Comprehensive facility management",
    body: "Security, housekeeping, technical maintenance and soft services under one team.",
    icon: ClipboardText,
  },
];

export const developerPillars: Pillar[] = [
  {
    title: "Ready before day one",
    body: "All systems, services and infrastructure verified and prepared before possession.",
    icon: Gauge,
  },
  {
    title: "Operationally verified",
    body: "Inspections, testing and checks for a safe, seamless start.",
    icon: ShieldCheck,
  },
  {
    title: "Professionally managed",
    body: "An experienced team and structured processes with zero operational gaps.",
    icon: UserCircle,
  },
  {
    title: "Cost and compliance assured",
    body: "Transparent reporting, AMC tracking and full regulatory compliance.",
    icon: Receipt,
  },
];

export const developerExecution = [
  "Site inspections and readiness checks",
  "MEP systems and technical verification",
  "Housekeeping and common area preparation",
  "Security setup and access management",
  "Documentation and handover coordination",
  "Move-in support and occupant experience",
];

export const developerManage = [
  {
    title: "Admin management",
    items: [
      "Vendor documentation and contracts",
      "Resident communication support",
      "Escalation handling and follow-ups",
      "Compliance and regulatory support",
      "Structured reporting to the developer",
      "Move-in coordination support",
    ],
  },
  {
    title: "Facility management",
    items: [
      "Security and access management",
      "Daily housekeeping operations",
      "Technical maintenance scheduling",
      "AMC and service contract tracking",
      "Common area upkeep and inspection",
      "Snag identification and resolution",
    ],
  },
] as [
  { title: string; items: string[] },
  { title: string; items: string[] },
];

export const developerProcess: Step[] = [
  {
    title: "Site assessment",
    body: "We understand your project: scope, gaps, timeline and what must be in place before possession.",
  },
  {
    title: "Operational setup",
    body: "The right team deployed, vendors onboarded, systems activated and the building made ready.",
  },
  {
    title: "On-ground execution",
    body: "Daily operations running: security, housekeeping, maintenance, reporting and resident coordination.",
  },
  {
    title: "Handover management",
    body: "A clean transition from developer-managed operations to the society, documented, compliant and complete.",
  },
];
