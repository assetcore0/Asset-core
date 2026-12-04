import type { Metadata } from "next";
import { AboutHero } from "@/components/about/Hero/AboutHero";
import { Approach } from "@/components/about/Approach/Approach";
import { Day } from "@/components/about/Day/Day";
import { Manifesto } from "@/components/about/Manifesto/Manifesto";
import { Mission } from "@/components/about/Mission/Mission";
import { Principles } from "@/components/about/Principles/Principles";
import { Ticker } from "@/components/about/Ticker/Ticker";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: `${site.fullName} is a ${site.city}-based integrated facility management company.`,
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <Mission />
      <Ticker />
      <Approach />
      <Day />
      <Principles />
      <Manifesto />
      <CtaBanner />
    </>
  );
}
