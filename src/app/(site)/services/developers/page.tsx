import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbs, servicePage } from "@/lib/seo";
import type { Metadata } from "next";
import { DevelopersHero } from "@/components/developers/Hero/DevelopersHero";
import { Pillars } from "@/components/developers/Pillars/Pillars";
import { Pressure } from "@/components/developers/Pressure/Pressure";
import { Support } from "@/components/developers/Support/Support";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Process } from "@/components/services/Process/Process";
import { Scope } from "@/components/services/Scope/Scope";
import { developerManage, developerProcess } from "@/data/developers";

export const metadata: Metadata = {
  alternates: { canonical: "/services/developers" },
  openGraph: { url: "/services/developers", images: ["/opengraph-image.jpg"] },
  title: "Pre-possession management for developers",
  description:
    "Operational readiness, a dedicated manager and a clean handover for new residential and commercial projects.",
};

export default function DevelopersPage() {
  return (
    <>
      <JsonLd data={breadcrumbs("/services/developers")} />
      <JsonLd data={servicePage("/services/developers", metadata)} />
      <DevelopersHero />
      <Pressure />
      <Support />
      <Pillars />
      <Scope
        groups={developerManage}
        body="Administration and facilities for your project, handled by one team."
      />
      {/* The hero's "See our approach" button jumps here. */}
      <div id="approach" className="scroll-mt-20">
        <Process title="A process built around your possession timeline." steps={developerProcess} />
      </div>
      <CtaBanner
        title="One day to hand over, done right."
        body="Your project took years to build. Let us make the handover clean and complete."
      />
    </>
  );
}
