import type { Metadata } from "next";
import { Almarai, Instrument_Serif } from "next/font/google";
import "./globals.css";

const almarai = Almarai({
  variable: "--font-almarai",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Orchard Oasis | Mountain Retreat",
  description:
    "Orchard Oasis - Cottage & Orchard Retreat. A mountain home surrounded by apple, apricot, peach and walnut orchards with valley sunsets and warm hospitality.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${almarai.variable} ${instrumentSerif.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-cocoa font-sans text-primary overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
