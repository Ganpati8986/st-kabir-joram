import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { school } from "@/lib/data";

const site = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const description = `${school.name}, ${school.city}, ${school.state}. ${school.tagline}. Admissions, notices, calendar and gallery.`;

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: `${school.name} | ${school.city}`, template: `%s | ${school.name}` },
  description,
  openGraph: { title: school.name, description, type: "website", locale: "en_IN", siteName: school.name },
  twitter: { card: "summary_large_image", title: school.name, description },
};
export const viewport: Viewport = { themeColor: "#0B4DA2" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "School",
  name: school.name,
  slogan: school.tagline,
  telephone: school.phone,
  email: school.email,
  address: { "@type": "PostalAddress", streetAddress: school.address, addressLocality: school.city, addressRegion: school.state, addressCountry: "IN" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700;900&family=Nunito+Sans:wght@400;600;700;800&display=swap"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <SmoothScroll>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
