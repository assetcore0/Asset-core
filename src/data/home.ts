import {
  ClipboardText,
  Handshake,
  Wallet,
  Wrench,
} from "@phosphor-icons/react/ssr";
import type { Icon } from "@phosphor-icons/react";
import type { Problem } from "@/components/sections/ProblemGrid";

export type Handle = {
  title: string;
  body: string;
  icon: Icon;
  /** What this area covers day to day. Taken from the "What we manage" pages of the decks. */
  points: string[];
};

export const handleItems: Handle[] = [
  {
    title: "Budget planning and cost control",
    body: "Structured financial planning for sustainable operations.",
    icon: Wallet,
    points: [
      "Annual budget planning",
      "Invoice verification",
      "Expense monitoring",
      "AMC cost tracking",
      "Cost optimisation without cutting service quality",
    ],
  },
  {
    title: "Vendor management",
    body: "Selection, supervision and accountability of service partners.",
    icon: Handshake,
    points: [
      "Vendor onboarding",
      "Performance tracking",
      "Escalation management",
      "Supervision and accountability",
      "All vendors under one management system",
    ],
  },
  {
    title: "Maintenance and facilities",
    body: "Smooth daily operations and upkeep of common infrastructure.",
    icon: Wrench,
    points: [
      "Security management",
      "Housekeeping supervision",
      "Technical maintenance scheduling",
      "AMC management and tracking",
      "Common area inspections",
      "Preventive maintenance planning",
    ],
  },
  {
    title: "Administrative management",
    body: "Documentation, compliance and resident communication support.",
    icon: ClipboardText,
    points: [
      "Resident communication support",
      "Society documentation",
      "Compliance and regulatory assistance",
      "Committee coordination",
      "Meeting and record management",
      "Bye-law and governance assistance",
    ],
  },
];

export const homeProblems: Problem[] = [
  {
    title: "Vendor accountability",
    body: "Multiple service providers and no single point of ownership. Issues keep getting passed around.",
  },
  {
    title: "Reporting gaps",
    body: "Committees lack visibility into daily operations, expenses and vendor performance.",
  },
  {
    title: "Resident expectations",
    body: "Residents expect prompt responses, smooth operations and timely resolutions.",
  },
  {
    title: "Administrative burden",
    body: "Documentation, compliance and meeting records consume valuable committee time.",
  },
  {
    title: "AMC and maintenance tracking",
    body: "Missed service schedules and delayed maintenance lead to avoidable breakdowns and costs.",
  },
  {
    title: "Financial oversight",
    body: "Budgets, invoices and expenses need continuous monitoring and accountability.",
  },
];

/** Each problem above paired with the matching "Why Asset Core" answer from the decks. */
const problemAnswers: { title: string; body: string }[] = [
  {
    title: "One management system",
    body: "All vendors coordinated through one system, with one point of ownership.",
  },
  {
    title: "Strong reporting structure",
    body: "Transparent updates on operations, expenses and service performance.",
  },
  {
    title: "Dedicated property manager",
    body: "A single accountable professional who resolves resident requests on priority.",
  },
  {
    title: "Administrative expertise",
    body: "Documentation, compliance and governance support handled professionally.",
  },
  {
    title: "Proactive maintenance",
    body: "AMC schedules and preventive checklists reviewed, so issues are caught before residents notice.",
  },
  {
    title: "Cost optimisation",
    body: "Better control over budgets while maintaining service quality.",
  },
];

export type ProblemPair = Problem & { answer: { title: string; body: string } };

export const problemPairs: ProblemPair[] = homeProblems.map((problem, i) => ({
  ...problem,
  answer: problemAnswers[i],
}));
