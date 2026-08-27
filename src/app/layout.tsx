import type { Metadata } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.thevisakh.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "VISAKH — Building Controls, Energy Performance & Smart Buildings",
    template: "%s — VISAKH",
  },
  description:
    "Visakh works across BMS, HVAC controls, energy performance and smart buildings — helping systems move from simply operating to actually performing. Home of the Controls Community for building automation engineers.",
  keywords: [
    "BMS engineer",
    "BMS troubleshooting",
    "HVAC controls",
    "BACnet troubleshooting",
    "building automation",
    "smart buildings",
    "energy performance",
    "controls engineering",
    "building controls community",
  ],
  openGraph: {
    title: "VISAKH — Beyond the System.",
    description:
      "Building Controls | Energy Performance | Smart Buildings. Explore the work, and join the Controls Community.",
    url: siteUrl,
    siteName: "VISAKH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VISAKH — Beyond the System.",
    description: "Building Controls | Energy Performance | Smart Buildings.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${plexMono.variable}`}>
      <body className="font-body bg-base text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-signal focus:text-base focus:px-4 focus:py-2 focus:rounded"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
