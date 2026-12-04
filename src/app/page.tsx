import { Audience } from "@/components/home/Audience/Audience";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Handle } from "@/components/home/Handle/Handle";
import { Hero } from "@/components/home/Hero/Hero";
import { Problems } from "@/components/home/Problems/Problems";
import { Segments } from "@/components/home/Segments/Segments";
import { WhyBand } from "@/components/sections/WhyBand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Segments />
      <Handle />
      <Audience />
      <Problems />
      <WhyBand />
      <CtaBanner />
    </>
  );
}
