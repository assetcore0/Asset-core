import { AudienceSplit } from "@/components/sections/AudienceSplit";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Handle } from "@/components/home/Handle/Handle";
import { Hero } from "@/components/home/Hero/Hero";
import { ProblemGrid } from "@/components/sections/ProblemGrid";
import { Segments } from "@/components/home/Segments/Segments";
import { WhyBand } from "@/components/sections/WhyBand";
import { homeProblems } from "@/data/home";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Segments />
      <Handle />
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
