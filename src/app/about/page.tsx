import type { Metadata } from "next";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { PageHero } from "@/components/sections/PageHero";
import { PhotoStatement } from "@/components/sections/PhotoStatement";
import { PrincipleRows } from "@/components/sections/PrincipleRows";
import { ServedPills } from "@/components/sections/ServedPills";
import { principles } from "@/data/about";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: `${site.fullName} is a ${site.city}-based integrated facility management company.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="One team. Full accountability. Zero gaps."
        subtitle="Asset Core is a Pune-based property management company for societies, developers and commercial properties."
        primary={{ label: site.ctaLabel, href: site.ctaHref }}
        secondary={{ label: "Our services", href: "/services" }}
        image={{
          src: "/images/property-manager.jpg",
          alt: "An Asset Core property manager inspecting a residential complex",
        }}
      />
      <PrincipleRows title="How we work." items={principles} />
      <PhotoStatement
        statement="We simplify operations so owners can focus on their community."
        image={{
          src: "/images/community.jpg",
          alt: "Residents enjoying a well-managed community lawn",
        }}
      />
      <ServedPills />
      <CtaBanner />
    </>
  );
}
