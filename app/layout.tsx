import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { SITE_URL, SITE_NAME, OG_IMAGE, businessJsonLd, websiteJsonLd } from "@/lib/seo";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], weight: ["500", "600", "700", "800"] });

const title = "Vanguard Truckers | Every Mile. On Time.";
const description =
  "Family-run carrier moving drop-and-hook freight across all 48 states. Honest pay every Friday, home time every 4 weeks, and 24/7 dispatch that picks up. Now hiring CDL-A drivers.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  verification: { google: "T3927QhCZkBZHnYUuCaJfs3HkaPdvFFrSmE3405LO4c" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: SITE_NAME,
    title,
    description,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Vanguard Truckers semi-truck on the highway" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [OG_IMAGE],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable} antialiased`}>
      <body className="min-h-screen font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([websiteJsonLd, businessJsonLd]).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
