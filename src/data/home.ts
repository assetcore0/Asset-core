import {
  ClipboardText,
  Handshake,
  Wallet,
  Wrench,
} from "@phosphor-icons/react/ssr";
import type { Problem } from "@/components/sections/ProblemGrid";
import type { Handle } from "@/components/sections/HandleRow";

export const handleItems: Handle[] = [
  {
    title: "Budget planning and cost control",
    body: "Structured financial planning for sustainable operations.",
    icon: Wallet,
  },
  {
    title: "Vendor management",
    body: "Selection, supervision and accountability of service partners.",
    icon: Handshake,
  },
  {
    title: "Maintenance and facilities",
    body: "Smooth daily operations and upkeep of common infrastructure.",
    icon: Wrench,
  },
  {
    title: "Administrative management",
    body: "Documentation, compliance and resident communication support.",
    icon: ClipboardText,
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
