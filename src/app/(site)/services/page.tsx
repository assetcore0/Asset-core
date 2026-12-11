import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbs } from "@/lib/seo";
import type { Metadata } from "next";
import { Compare } from "@/components/services/Compare/Compare";
import { ServicesHero } from "@/components/services/Hero/ServicesHero";
import { Scope } from "@/components/services/Scope/Scope";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  alternates: { canonical: "/services" },
  openGraph: { url: "/services", images: ["/opengraph-image.jpg"] },
  title: "Services",
  description:
    "Facility and administrative management for housing societies and developers in Pune.",
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbs("/services")} />
      <ServicesHero />
      <Scope />
      <Compare />
      <CtaBanner />
    </>
  );
}
