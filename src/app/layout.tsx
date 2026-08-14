import type { Metadata } from "next";
import { Playfair_Display, Nunito_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EmergencyButton from "@/components/EmergencyButton";
import WhatsAppButton from "@/components/WhatsAppButton";

const heading = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const body = Nunito_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

const description =
  "Kupuma means 'to rest from work' — gentle, dignified funeral support for families across the Western Cape. Documentation, removal & storage, embalming, cremation, repatriation across SADC borders, and flexible care even without a policy.";

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL in production so social cards resolve to absolute URLs.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Kupuma | Compassionate Funeral & Repatriation Care, Western Cape",
  description,
  keywords:
    "funeral services Western Cape, repatriation, SADC repatriation, no funeral policy, embalming, cremation, coffin casket, undertaker Cape Town",
  openGraph: {
    // The image comes from src/app/opengraph-image.png automatically.
    title: "Kupuma Funeral Services | Western Cape & SADC Repatriation",
    description,
    siteName: "Kupuma Funeral Services",
    locale: "en_ZA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kupuma Funeral Services",
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-cream text-ink font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <EmergencyButton />
        <WhatsAppButton />
      </body>
    </html>
  );
}
