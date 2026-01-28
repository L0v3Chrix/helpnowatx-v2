import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { CrisisRibbon } from "@/components/CrisisRibbon";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#15131a",
};

export const metadata: Metadata = {
  title: {
    default: "Help Now ATX | Real Help. Right Now. No Judgment.",
    template: "%s | Help Now ATX",
  },
  description:
    "Connect instantly to 516+ verified resources in Austin, TX. Food, shelter, healthcare, recovery, crisis support and more. Powered by Heart Forward Foundation.",
  keywords: [
    "Austin resources",
    "Texas help",
    "crisis support",
    "food assistance",
    "housing help",
    "recovery resources",
    "Travis County",
    "Heart Forward Foundation",
  ],
  authors: [{ name: "Help Now ATX" }, { name: "Heart Forward Foundation" }],
  creator: "Help Now ATX × Heart Forward Foundation",
  publisher: "Heart Forward Foundation",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://helpnowatx.org"
  ),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Help Now ATX",
    title: "Help Now ATX | Real Help. Right Now.",
    description:
      "Connect instantly to 516+ verified resources in Austin, TX. Powered by Heart Forward Foundation.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Help Now ATX - Powered by Heart Forward Foundation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Help Now ATX | Real Help. Right Now.",
    description:
      "Connect instantly to 516+ verified resources in Austin, TX.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen antialiased bg-hf text-cream">
        <CrisisRibbon />
        <SiteHeader />
        <main className="min-h-[calc(100vh-200px)]">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
