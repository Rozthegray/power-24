import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
// ============================================================
// app/layout.tsx
// Root layout. Metadata, viewport, security meta tags.
// ============================================================

import type { Metadata, Viewport } from "next";
import SiteFooter from "@/components/SiteFooter";
import "./globals.css";


const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Power 24 — Solar Quotes for Nigeria",
  description:
    "Describe your appliances in plain English. Get an AI-calculated solar system with real Naira pricing, instantly. Nigeria's smartest solar sizing tool.",
  keywords: [
    "solar energy Nigeria",
    "solar panel quote Lagos",
    "off-grid solar Nigeria",
    "solar inverter price Nigeria",
    "hybrid solar system",
    "NEPA alternative",
    "backup power Nigeria",
    "solar battery price Nigeria",
  ],
  authors: [{ name: "Power 24 Nigeria" }],
  openGraph: {
    title: "Power 24 — Solar Quotes for Nigeria",
    description: "Get your AI-powered solar system quote in seconds.",
    type: "website",
    locale: "en_NG",
  },
  // Disable search engine indexing during development
  robots: {
    index: process.env.NODE_ENV === "production",
    follow: process.env.NODE_ENV === "production",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F59E0B",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-NG" suppressHydrationWarning className={`${jakarta.variable} ${jetbrainsMono.variable} antialiased`}>
      <head>
        {/* Security meta tags */}
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        {/* Preconnect to Google Fonts for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="font-sans bg-[#FBFBFD] text-[#1D1D1F] antialiased selection:bg-amber-200 selection:text-[#1D1D1F]">{children}
        <SiteFooter /></body>
    </html>
  );
}
