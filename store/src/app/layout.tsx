import type { Metadata } from "next";
import { Alegreya_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { CartProvider } from "@/context/CartContext";
import { LaunchOfferProvider } from "@/context/LaunchOfferContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PromoBanner from "@/components/PromoBanner";
import SiteChrome from "@/components/SiteChrome";
import CustomAnalytics from "@/components/Analytics";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

// Fallback body font where Optima isn't installed (Windows, Android).
const bodySans = Alegreya_Sans({
  variable: "--font-alegreya-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const SITE_TITLE = "Wells Diamonds | Lab-Grown Diamond Jewelry, Made to Order";
const SITE_DESCRIPTION =
  "Lab-grown diamond necklaces, rings, earrings and tennis bracelets in 14K and 18K gold, made to order. " +
  "Pink, yellow and blue diamonds, angel wing pendants and custom fine jewelry.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Wells Diamonds",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  // Google ignores the keywords tag; titles, descriptions and page text carry the search terms.
  // Kept for other search engines.
  keywords: [
    "lab-grown diamond jewelry",
    "lab grown diamond necklace",
    "lab grown diamond earrings",
    "lab grown diamond tennis bracelet",
    "lab grown engagement rings",
    "pink diamond necklace",
    "angel wing necklace",
    "colored diamond jewelry",
    "14k gold diamond jewelry",
    "custom fine jewelry",
    "made to order jewelry",
  ],
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

// Brand and site details for search engines (Organization + WebSite structured data).
const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#store`,
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#store` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // data-scroll-behavior: Next 16 turns off the CSS smooth scroll during page changes, so a new page opens at the top
    <html lang="en" data-scroll-behavior="smooth" className={`${bodySans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }} />
        <LaunchOfferProvider>
          <CartProvider>
            <SiteChrome banner={<PromoBanner />} header={<Header />} footer={<Footer />}>
              {children}
            </SiteChrome>
          </CartProvider>
        </LaunchOfferProvider>
        <Analytics />
        <SpeedInsights />
        <CustomAnalytics />
      </body>
    </html>
  );
}
