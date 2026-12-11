import { ogImage } from "@/lib/seo";
import type { Metadata } from "next";
import { Clients } from "@/components/home/Clients/Clients";
import { Audience } from "@/components/home/Audience/Audience";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Handle } from "@/components/home/Handle/Handle";
import { Hero } from "@/components/home/Hero/Hero";
import { Problems } from "@/components/home/Problems/Problems";
import { Segments } from "@/components/home/Segments/Segments";
import { Why } from "@/components/home/Why/Why";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", images: [ogImage] },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Segments />
      <Clients />
      <Handle />
      <Audience />
      <Problems />
      <Why />
      <CtaBanner />
    </>
  );
}
