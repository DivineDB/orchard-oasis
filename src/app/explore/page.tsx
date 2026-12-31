import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FinalInquiryBanner } from "@/components/home/FinalInquiryBanner";
import { OnPropertyHighlightsSection } from "@/components/explore/OnPropertyHighlightsSection";
import { NearbySpotsSection } from "@/components/explore/NearbySpotsSection";
import {
  ExplorePageShell,
  ExploreSectionNav,
  ParallaxImageFrame,
  RevealFade,
  RevealLine,
} from "@/components/explore/ExploreMotion";

export const metadata: Metadata = {
  title: "Explore Mukteshwar | Orchard Oasis",
  description:
    "Orchard trails, stargazing, bonfires, Chauli Ki Jali, Mukteshwar Dham, Bhalu Gaad Falls, and quiet village cafés near Orchard Oasis.",
};

export default function ExplorePage() {
  return (
    <ExplorePageShell>
      {/* Editorial Hero */}
      <section className="bg-wire-bg pt-12 md:pt-20 pb-14 md:pb-20 border-b border-wire-border/70">
        <div className="wire-container space-y-10 md:space-y-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="space-y-4 max-w-3xl">
              <RevealFade immediate delay={0.04} y={10}>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#8c8a84]">
                  Mukteshwar &middot; 2,285 m
                </p>
              </RevealFade>
              <h1 className="font-sans font-semibold text-[2rem] sm:text-[2.7rem] lg:text-[3.35rem] leading-[1.08] tracking-[-0.03em] text-wire-ink">
                <RevealLine immediate delay={0.12}>
                  Explore Mukteshwar
                </RevealLine>
                <RevealLine
                  immediate
                  delay={0.22}
                  className="font-cormorant italic font-normal text-[1.14em] tracking-[-0.01em] text-[#6d675d]"
                >
                  quiet mornings at Orchard Oasis, open trails beyond.
                </RevealLine>
              </h1>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-5 max-w-sm">
              <RevealFade immediate delay={0.28} y={14}>
                <p className="font-editorial text-[15px] leading-[1.68] text-[#4a4843] lg:text-right">
                  From terraced fruit orchards and starlit evenings at home to
                  temple steps, forest waterfalls, and sunlit village cafés
                  nearby.
                </p>
              </RevealFade>
              <RevealFade immediate delay={0.36} y={10}>
                <ExploreSectionNav />
              </RevealFade>
            </div>
          </div>

          <figure className="space-y-3">
            <ParallaxImageFrame
              immediate
              delay={0.26}
              className="w-full aspect-[16/9] md:aspect-[21/9] max-h-[560px] bg-wire-slot border border-wire-border/60"
            >
              <Image
                src="/img/explore-himalayas.jpg"
                alt="Snow-clad Himalayan peaks framed by pine branches under a clear pale blue sky in Mukteshwar"
                fill
                priority
                quality={85}
                sizes="(max-width: 1440px) 100vw, 1360px"
                className="object-cover object-center"
              />
            </ParallaxImageFrame>
            <RevealFade immediate delay={0.32} y={6}>
              <figcaption className="text-[11px] font-sans tracking-[0.08em] uppercase text-[#8c8a84]">
                The Kumaon Himalayan Range &mdash; viewed from Mukteshwar Temple
              </figcaption>
            </RevealFade>
          </figure>
        </div>
      </section>

      {/* Section 1: On-Property Highlights */}
      <OnPropertyHighlightsSection />

      {/* Section 2: Nearby Spots (editorial split cards) */}
      <NearbySpotsSection />

      {/* Closing Quiet Invitation */}
      <section className="bg-wire-surface border-t border-wire-border/80 py-12 sm:py-16 md:py-24">
        <div className="wire-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <ParallaxImageFrame
                delay={0.08}
                className="aspect-[4/3] sm:aspect-[4/5] max-h-[540px] w-full bg-wire-slot border border-wire-border/60"
              >
                <Image
                  src="/img/explore-sunset.webp"
                  alt="Warm sunset dropping behind layered indigo mountain peaks in Mukteshwar"
                  fill
                  quality={85}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
              </ParallaxImageFrame>
            </div>

            <div className="lg:col-span-7 space-y-7 max-w-xl">
              <RevealFade delay={0.06} y={10}>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#8c8a84]">
                  Plan Your Days
                </p>
              </RevealFade>
              <h2 className="font-sans font-semibold text-2xl sm:text-3xl lg:text-[2.6rem] leading-[1.08] tracking-[-0.03em] text-wire-ink">
                <RevealLine delay={0.12}>Leave the itinerary loose.</RevealLine>
                <RevealLine
                  delay={0.22}
                  className="font-cormorant italic font-normal text-[1.16em] tracking-[-0.01em] text-[#6d675d]"
                >
                  We&rsquo;ll point you toward the best light.
                </RevealLine>
              </h2>
              <RevealFade delay={0.28} y={14}>
                <p className="font-editorial text-[15px] leading-[1.72] text-[#4a4843]">
                  Whether you want a quiet morning drive to Chauli Ki Jali, an
                  unhurried lunch in Sitla, or a local cab for Bhalu Gaad Falls,
                  we&rsquo;re glad to share seasonal timings and arrange things
                  around your pace.
                </p>
              </RevealFade>
              <RevealFade delay={0.36} y={10}>
                <div className="pt-2">
                  <Link
                    href="/inquire"
                    className="group inline-flex items-center gap-3 min-h-[44px] border-b border-wire-ink pb-1.5 text-sm font-medium tracking-[0.02em] text-wire-ink hover:opacity-75 transition-opacity"
                  >
                    <span>Inquire About Dates</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </RevealFade>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA Banner */}
      <FinalInquiryBanner
        variant="wall"
        backgroundImage="/img/cta-brick-wall.webp"
        objectPositionClass="object-[78%_50%]"
        whatsAppMessage="Hi Orchard Oasis, I was exploring Mukteshwar spots on your site and would love to plan a trip."
      />
    </ExplorePageShell>
  );
}
