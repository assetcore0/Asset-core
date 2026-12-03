import type { Metadata } from "next";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { ImageList } from "@/components/sections/ImageList";
import { ManageColumns } from "@/components/sections/ManageColumns";
import { PageHero } from "@/components/sections/PageHero";
import { PillarTiles } from "@/components/sections/PillarTiles";
import { ProblemGrid } from "@/components/sections/ProblemGrid";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import {
  developerExecution,
  developerManage,
  developerPillars,
  developerProblems,
  developerProcess,
  developerSupport,
} from "@/data/developers";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Pre-possession management for developers",
  description:
    "Operational readiness, a dedicated manager and a clean handover for new residential and commercial projects.",
};

export default function DevelopersPage() {
  return (
    <>
      <PageHero
        title="Your building, operationally ready before residents arrive."
        subtitle="Pre-possession maintenance, a dedicated manager and a clean handover to the society."
        primary={{ label: site.ctaLabel, href: site.ctaHref }}
        secondary={{ label: "See our approach", href: "#approach" }}
        image={{
          src: "/images/hero-towers.jpg",
          alt: "New residential towers ready for possession",
        }}
      />
      <ProblemGrid
        title="Possession day is fixed. Operational readiness is not."
        items={developerProblems}
      />
      <FeatureGrid title="We get your building ready." items={developerSupport} />
      <PillarTiles
        title="Built ready. Handed over right."
        body="Every system, space and service prepared so your project is operational from day one."
        items={developerPillars}
      />
      <ImageList
        title="Excellence happens on the ground."
        items={developerExecution}
        image={{
          src: "/images/possession.jpg",
          alt: "Buyers reviewing a possession checklist",
        }}
      />
      <ManageColumns groups={developerManage} />
      <ProcessSteps
        id="approach"
        title="A process built around your possession timeline."
        steps={developerProcess}
      />
      <CtaBanner
        title="One day to hand over, done right."
        body="Your project took years to build. Let us make the handover clean and complete."
      />
    </>
  );
}
