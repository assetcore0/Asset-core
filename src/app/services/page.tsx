import type { Metadata } from "next";
import { AudienceSplit } from "@/components/sections/AudienceSplit";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { ManageColumns } from "@/components/sections/ManageColumns";
import { PageHero } from "@/components/sections/PageHero";
import { servicesManage } from "@/data/services";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Facility and administrative management for housing societies and developers in Pune.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Services for societies and developers."
        subtitle="Two focused offerings, one standard: a dedicated manager and full accountability."
        primary={{ label: site.ctaLabel, href: site.ctaHref }}
        secondary={{ label: "Society services", href: "/services/societies" }}
        image={{
          src: "/images/housekeeping.jpg",
          alt: "Housekeeping staff cleaning a corporate office floor",
        }}
      />
      <AudienceSplit title="Choose the service that fits." />
      <ManageColumns groups={servicesManage} />
      <CtaBanner />
    </>
  );
}
