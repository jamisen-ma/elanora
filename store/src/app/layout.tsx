import type { Metadata } from "next";
import { Alegreya_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { CartProvider } from "@/context/CartContext";
import AnnouncementBar from "@/components/AnnouncementBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SiteChrome from "@/components/SiteChrome";
import CustomAnalytics from "@/components/Analytics";
import {
  CONTACT_EMAIL,
  INSTAGRAM_URL,
  SHARE_IMAGE,
  SHIP_COUNTRIES,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
  TIKTOK_URL,
} from "@/lib/site";
import "./globals.css";

// Fallback body font where Optima isn't installed (Windows, Android).
const bodySans = Alegreya_Sans({
  variable: "--font-alegreya-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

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
    "9k gold diamond jewelry",
    "custom fine jewelry",
    "made to order jewelry",
  ],
  // Only what every page shares: a page without its own `openGraph` inherits this, so a title or
  // url here would make it present itself as the homepage. Link previews then use the page's own
  // <title>, meta description and canonical. The homepage sets its title and url in app/page.tsx.
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    images: [SHARE_IMAGE],
  },
  // No title or description here: pages without their own `twitter` inherit this, and X then
  // uses each page's og:title and og:description instead of the homepage's.
  twitter: {
    card: "summary_large_image",
    images: [SHARE_IMAGE.url],
  },
};

// Brand and site details for search engines and AI assistants (OnlineStore + WebSite structured
// data). The return policy matches SALE_POLICY: every piece is made to order, so no returns.
const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "OnlineStore",
      "@id": `${SITE_URL}/#store`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/icon.png`,
      description: SITE_DESCRIPTION,
      email: CONTACT_EMAIL,
      sameAs: [INSTAGRAM_URL, TIKTOK_URL],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: CONTACT_EMAIL,
        availableLanguage: "English",
      },
      areaServed: SHIP_COUNTRIES,
      knowsAbout: [
        "Lab-grown diamonds",
        "Moissanite",
        "Engagement rings",
        "Fine jewelry",
        "Custom jewelry",
      ],
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: SHIP_COUNTRIES,
        returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
        merchantReturnLink: `${SITE_URL}/shipping-returns`,
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      // Other names people search for; Google picks its site-name label from these.
      alternateName: ["Wells Diamond", "wellsdiamond.com"],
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
        <CartProvider>
          <SiteChrome banner={<AnnouncementBar />} header={<Header />} footer={<Footer />}>
            {children}
          </SiteChrome>
        </CartProvider>
        <Analytics />
        <SpeedInsights />
        <CustomAnalytics />
      </body>
    </html>
  );
}
