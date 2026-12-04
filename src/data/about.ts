import type { Icon } from "@phosphor-icons/react";
import {
  ChartLineUp,
  ListChecks,
  MagnifyingGlass,
  UsersThree,
} from "@phosphor-icons/react/ssr";

export type Principle = { title: string; body: string };

export const principles: Principle[] = [
  {
    title: "One point of ownership",
    body: "One accountable property manager per site, instead of many agencies passing issues around.",
  },
  {
    title: "Always visible",
    body: "Structured daily and monthly reporting, so committees and developers see what is happening without having to ask.",
  },
  {
    title: "Scheduled, not reactive",
    body: "AMC tracking, preventive maintenance and inspections follow a schedule, so problems are caught early.",
  },
];

/** Photos for the About hero. The first one is also the still image on phones and tablets. */
export const heroSlides = [
  { src: "/images/property-manager.jpg", alt: "An Asset Core property manager inspecting a residential complex" },
  { src: "/images/community.jpg", alt: "Residents enjoying a well-managed community lawn" },
  { src: "/images/business-park.jpg", alt: "A business park at dusk" },
  { src: "/images/hero-society.jpg", alt: "Residential towers managed by Asset Core" },
] as const;

export type ApproachStep = { title: string; body: string; icon: Icon };

/** "Our approach" page of the societies deck. */
export const approach: ApproachStep[] = [
  {
    title: "Society assessment",
    body: "Understanding infrastructure, existing systems, vendors and operational challenges.",
    icon: MagnifyingGlass,
  },
  {
    title: "Operational planning",
    body: "Creating structured processes, budgets and service frameworks.",
    icon: ListChecks,
  },
  {
    title: "On-ground management",
    body: "Daily administration, facility operations and resident coordination.",
    icon: UsersThree,
  },
  {
    title: "Continuous improvement",
    body: "Regular reporting, audits and operational optimisation.",
    icon: ChartLineUp,
  },
];

/** "A day with Asset Core" page of the societies deck. */
export const dayItems = [
  {
    title: "Morning briefing and staff attendance",
    body: "We start the day with staff attendance, task allocation and a quick review of pending issues.",
  },
  {
    title: "Property inspection",
    body: "Our manager inspects common areas, facilities and ongoing maintenance to ensure everything is in order.",
  },
  {
    title: "Vendor coordination",
    body: "We coordinate with service providers, track progress and ensure timely service delivery.",
  },
  {
    title: "Resident request resolution",
    body: "We respond to resident requests quickly and ensure complaints are resolved on priority.",
  },
  {
    title: "Preventive maintenance review",
    body: "We review AMC schedules, follow preventive maintenance checklists and reduce breakdowns before they happen.",
  },
  {
    title: "Documentation and compliance",
    body: "We keep all records, compliance documents and regulatory requirements up to date.",
  },
  {
    title: "Committee updates",
    body: "We share important updates, discuss pending items and align on priorities.",
  },
  {
    title: "Daily reporting and follow-up",
    body: "We close the day with reports, dashboards and follow-ups to ensure nothing falls through.",
  },
];
