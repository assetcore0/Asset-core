import type { Metadata } from "next";
import { Compare } from "@/components/services/Compare/Compare";
import { ServicesHero } from "@/components/services/Hero/ServicesHero";
import { Scope } from "@/components/services/Scope/Scope";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Facility and administrative management for housing societies and developers in Pune.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <Scope />
      <Compare />
      <CtaBanner />
    </>
  );
}
