import { AudienceSplit } from "@/components/sections/AudienceSplit";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { HandleRow } from "@/components/sections/HandleRow";
import { Hero } from "@/components/home/Hero/Hero";
import { ProblemGrid } from "@/components/sections/ProblemGrid";
import { SegmentsBento } from "@/components/sections/SegmentsBento";
import { WhyBand } from "@/components/sections/WhyBand";
import { handleItems, homeProblems } from "@/data/home";

export default function HomePage() {
  return (
    <>
      <Hero />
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
