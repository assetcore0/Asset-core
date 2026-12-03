import { AudienceSplit } from "@/components/sections/AudienceSplit";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { HandleRow } from "@/components/sections/HandleRow";
import { PageHero } from "@/components/sections/PageHero";
import { ProblemGrid } from "@/components/sections/ProblemGrid";
import { SegmentsBento } from "@/components/sections/SegmentsBento";
import { WhyBand } from "@/components/sections/WhyBand";
import { handleItems, homeProblems } from "@/data/home";
import { site } from "@/data/site";

export default function HomePage() {
  return (
    <>
      <PageHero
        title="Effortless management. Better community living."
        subtitle="Integrated facility management for housing societies, developers and commercial properties across Pune."
        primary={{ label: site.ctaLabel, href: site.ctaHref }}
        secondary={{ label: "Explore services", href: "/services" }}
        image={{
          src: "/images/hero-society.jpg",
          alt: "Residential towers managed by Asset Core",
        }}
      />
      <SegmentsBento />
      <HandleRow
        title="Everything your property needs, handled."
        body="Four areas of daily operations, run by one accountable team."
        items={handleItems}
      />
      <AudienceSplit />
      <ProblemGrid
        title="Property management should not be a second job."
        items={homeProblems}
      />
      <WhyBand />
      <CtaBanner />
    </>
  );
}
