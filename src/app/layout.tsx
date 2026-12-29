import type { Metadata, Viewport } from "next";
import {
  Caveat,
  Cormorant_Garamond,
  Inter,
  Newsreader,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MobileWhatsAppButton } from "@/components/layout/MobileWhatsAppButton";
import { ScrollToTopButton } from "@/components/layout/ScrollToTopButton";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-caveat",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "Orchard Oasis Mukteshwar — Wireframe",
  description:
    "Low-fidelity wireframe skeleton for Orchard Oasis Mukteshwar homestay showcase and inquiry site.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#E9EBE4",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable} ${newsreader.variable} ${caveat.variable} ${cormorant.variable}`}>
      <body className="min-h-dvh flex flex-col bg-wire-bg text-wire-ink font-sans antialiased">
        <SmoothScrollProvider>
          {/* Sticky Top Navigation */}
          <SiteHeader />

          {/* Main Page Content */}
          <main className="flex-1 overflow-x-clip">{children}</main>

          {/* Editorial Site Footer */}
          <SiteFooter />

          {/* Floating WhatsApp Button (Mobile Only) */}
          <MobileWhatsAppButton />

          {/* Minimal Floating Scroll to Top Button */}
          <ScrollToTopButton />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
