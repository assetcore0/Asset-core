import type { Metadata } from "next";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { DayGrid } from "@/components/sections/DayGrid";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { ManageColumns } from "@/components/sections/ManageColumns";
import { PageHero } from "@/components/sections/PageHero";
import { ProblemGrid } from "@/components/sections/ProblemGrid";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { homeProblems } from "@/data/home";
import { site } from "@/data/site";
import {
  societyDay,
  societyManage,
  societyProcess,
  societySupport,
} from "@/data/societies";

export const metadata: Metadata = {
  title: "Property management for housing societies",
  description:
    "A dedicated property manager for facilities, vendors and administration in housing societies.",
};

export default function SocietiesPage() {
  return (
    <>
      <PageHero
        title="Management that gives your committee its time back."
        subtitle="A dedicated property manager for facilities, vendors and administration, so your society runs smoothly every day."
        primary={{ label: site.ctaLabel, href: site.ctaHref }}
        secondary={{ label: "See a typical day", href: "#a-day" }}
        image={{
          src: "/images/hero-society.jpg",
          alt: "Residential society towers at dusk",
        }}
      />
      <ProblemGrid title="The reality on the ground." items={homeProblems} />
      <FeatureGrid title="How we support your society." items={societySupport} />
      <DayGrid
        id="a-day"
        title="A day with Asset Core."
        body="From the first inspection to the last report, we stay on top of every detail."
        steps={societyDay}
      />
      <ManageColumns groups={societyManage} />
      <ProcessSteps title="A process built around your community." steps={societyProcess} />
      <CtaBanner
        title="Give your committee its time back."
        body="Tell us about your society and we will propose a management plan."
      />
    </>
  );
}
