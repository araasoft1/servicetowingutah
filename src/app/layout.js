import { Roboto } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CallButton from "@/components/layout/CallButton";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { business, businessJsonLd, jsonLdGraph, websiteJsonLd } from "@/lib/business";
import JsonLd from "@/components/ui/JsonLd";
import { Analytics } from "@vercel/analytics/next"

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-roboto",
  display: "swap",
});

const description =
  "Flatbed towing, accident recovery and roadside help across Bluffdale, Draper and the Salt Lake Valley. Call (801) 900-3869, any hour.";

export const metadata = {
  metadataBase: new URL(business.siteUrl),
  title: {
    default: "Towing in Bluffdale, UT | Service Towing Utah",
    template: "%s | Service Towing Utah",
  },
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: business.name,
    title: "Towing in Bluffdale, UT | Service Towing Utah",
    description,
    url: "/",
    images: [business.ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Towing in Bluffdale, UT | Service Towing Utah",
    description,
    images: [business.ogImage.url],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: "#eeeeee",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={roboto.variable} data-scroll-behavior="smooth">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-black focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <ScrollProgress />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <CallButton />
        <JsonLd data={jsonLdGraph(websiteJsonLd(), businessJsonLd())} />
      <Analytics />
      </body>
    </html>
  );
}
