import type { Metadata } from "next";
import { Manrope, Urbanist } from "next/font/google";
import { Preloader } from "@/components/layout/Preloader";
import { site } from "@/data/site";
import "./globals.css";

const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.fullName,
    title: `${site.fullName} | Integrated facility management in ${site.city}`,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
  title: {
    default: `${site.fullName} | Integrated facility management in ${site.city}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.fullName,
  url: site.url,
  description: site.description,
  areaServed: site.city,
  address: { "@type": "PostalAddress", addressLocality: site.city, addressRegion: site.region, addressCountry: "IN" },
  ...(site.contact.phone ? { telephone: site.contact.phone } : {}),
  ...(site.contact.email ? { email: site.contact.email } : {}),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${urbanist.variable} ${manrope.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <script
          type="application/ld+json"
          // "<" is escaped so the data can never close the script tag.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
        <Preloader />
        {children}
      </body>
    </html>
  );
}
