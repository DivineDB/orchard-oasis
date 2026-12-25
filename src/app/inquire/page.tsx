import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { DirectContactPanel } from "@/components/inquire/DirectContactPanel";
import { InquiryForm } from "@/components/inquire/InquiryForm";
import { GettingHereSection } from "@/components/inquire/GettingHereSection";
import { MiniFaqSection } from "@/components/inquire/MiniFaqSection";
import {
  ExplorePageShell,
  ParallaxImageFrame,
} from "@/components/explore/ExploreMotion";

export const metadata: Metadata = {
  title: "Inquire & Getting Here | Orchard Oasis Mukteshwar",
  description:
    "Check availability, message us on WhatsApp, view directions, and read common questions for your stay at Orchard Oasis Mukteshwar.",
};

export default function InquirePage() {
  return (
    <ExplorePageShell>
      <div className="bg-[#f8f6f2] text-wire-ink overflow-x-clip">
        {/* Full-Bleed Top Panoramic Banner */}
        <ParallaxImageFrame
          immediate
          delay={0.08}
          className="w-full h-[210px] sm:h-[280px] lg:h-[340px] bg-wire-slot"
        >
          <Image
            src="/img/valley.webp"
            alt="Mist drifting across the Kumaon valley beside Orchard Oasis in Mukteshwar"
            fill
            priority
            quality={85}
            sizes="100vw"
            className="object-cover object-center"
          />
        </ParallaxImageFrame>

        {/* Main Editorial Contact Split */}
        <section
          aria-label="Contact and Inquiry"
          className="py-12 sm:py-20 lg:py-24"
        >
          <div className="wire-container">
            <div className="mx-auto max-w-[960px] grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-12 lg:gap-20 items-start">
              <div className="md:col-span-5">
                <DirectContactPanel />
              </div>

              <div className="md:col-span-7">
                <Suspense fallback={null}>
                  <InquiryForm />
                </Suspense>
              </div>
            </div>
          </div>
        </section>

        <GettingHereSection />
        <MiniFaqSection />
      </div>
    </ExplorePageShell>
  );
}
