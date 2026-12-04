import {
  Buildings,
  ClipboardText,
  FlagBanner,
  Handshake,
  Scales,
  UserCircle,
} from "@phosphor-icons/react/ssr";
import type { Feature } from "@/components/sections/FeatureGrid";
import type { Step } from "@/components/services/Process/StepItems";

export const societySupport: Feature[] = [
  {
    title: "One-stop solution",
    body: "A single management partner for facility, administration and vendor coordination.",
    icon: Buildings,
  },
  {
    title: "Dedicated property manager",
    body: "One accountable professional managing daily operations and coordination.",
    icon: UserCircle,
  },
  {
    title: "Administrative system",
    body: "Structured documentation, resident communication and reporting processes.",
    icon: ClipboardText,
  },
  {
    title: "Bye-law consultancy",
    body: "Support for governance processes, compliance requirements and society regulations.",
    icon: Scales,
  },
  {
    title: "Vendor management",
    body: "Vendor onboarding, performance tracking and escalation management.",
    icon: Handshake,
  },
  {
    title: "Society initial set-up",
    body: "Support during society formation, committee transition and operational planning.",
    icon: FlagBanner,
  },
];

export const societyManage = [
  {
    title: "Admin management",
    items: [
      "Resident communication support",
      "Society documentation management",
      "Compliance and regulatory assistance",
      "Committee coordination support",
      "Escalation handling and follow-ups",
      "Meeting and record management",
      "Bye-law and governance assistance",
    ],
  },
  {
    title: "Facility management",
    items: [
      "Security management",
      "Housekeeping supervision",
      "Technical maintenance scheduling",
      "AMC management and tracking",
      "Common area inspections",
      "Vendor supervision and accountability",
      "Preventive maintenance planning",
    ],
  },
] as [
  { title: string; items: string[] },
  { title: string; items: string[] },
];

export const societyProcess: Step[] = [
  {
    title: "Society assessment",
    body: "Understanding infrastructure, existing systems, vendors and operational challenges.",
  },
  {
    title: "Operational planning",
    body: "Creating structured processes, budgets and service frameworks.",
  },
  {
    title: "On-ground management",
    body: "Daily administration, facility operations and resident coordination.",
  },
  {
    title: "Continuous improvement",
    body: "Regular reporting, audits and operational optimisation.",
  },
];
