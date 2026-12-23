import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileStickyCallBar } from "@/components/MobileStickyCallBar";
import { JsonLd } from "@/components/JsonLd";
import { SITE_CONFIG } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: SITE_CONFIG.brandName,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description:
    "Phone-only 24/7 residential and commercial plumbing dispatch in Jurupa Valley, CA. Fast help for burst pipes, drain cleaning, slab leaks, sewer repair, water heaters, and gas lines.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_CONFIG.brandName,
    url: SITE_CONFIG.domain,
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "L1Rn4htWEYTXWcejEnWFObEAe3w9Yj8mJkmguTr9d4k",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "Plumber",
    name: SITE_CONFIG.brandName,
    url: SITE_CONFIG.domain,
    areaServed: [
      { "@type": "City", name: "Jurupa Valley, CA" },
      { "@type": "Place", name: "Mira Loma, CA" },
      { "@type": "Place", name: "Rubidoux, CA" },
      { "@type": "Place", name: "Pedley, CA" },
      { "@type": "Place", name: "Glen Avon, CA" },
      { "@type": "Place", name: "Jurupa Hills, CA" },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Jurupa Valley",
      addressRegion: "CA",
      postalCode: "92509",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE_CONFIG.coordinates.lat,
      longitude: SITE_CONFIG.coordinates.lng,
    },
    hasMap: SITE_CONFIG.mapShareUrl,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
  };

  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="flex min-h-screen flex-col bg-white text-slate-800 antialiased">
        <JsonLd data={localBusinessSchema} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileStickyCallBar />
      </body>
    </html>
  );
}
