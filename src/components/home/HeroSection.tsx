import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  ParallaxImageFrame,
  RevealFade,
  RevealLine,
} from "@/components/explore/ExploreMotion";

/**
 * HOME SECTION 1: Hero Section
 * Minimal luxury hero with crisp immediate mount choreography.
 */
export function HeroSection() {
  return (
    <section className="bg-wire-bg border-b border-wire-border/70 pt-6 pb-12 sm:pt-8 sm:pb-14 md:py-12">
      <div className="wire-container space-y-6 sm:space-y-8">
        <ParallaxImageFrame
          immediate
          delay={0.08}
          className="aspect-[4/3] sm:aspect-[16/9] max-h-[560px] w-full bg-wire-slot border border-wire-border/60"
        >
          <Image
            src="/img/hero-day.webp"
            alt="Orchard Oasis heritage stone homestay surrounded by terraced fruit trees in Mukteshwar"
            fill
            priority
            quality={85}
            sizes="100vw"
            className="object-cover object-center"
          />
        </ParallaxImageFrame>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pt-1">
          <div className="max-w-2xl space-y-3">
            <RevealFade immediate delay={0.14} y={8}>
              <p className="text-[10.5px] uppercase tracking-[0.2em] text-[#8c8a84]">
                Mukteshwar &middot; Kumaon Hills
              </p>
            </RevealFade>
            <h1 className="font-cormorant font-medium text-[38px] sm:text-5xl lg:text-[3.9rem] leading-[1.04] tracking-[-0.02em] text-wire-ink">
              <RevealLine immediate delay={0.2}>
                A quiet stone home
              </RevealLine>
              <RevealLine
                immediate
                delay={0.28}
                className="italic font-normal text-[#6d675d]"
              >
                among the orchards.
              </RevealLine>
            </h1>
            <RevealFade immediate delay={0.34} y={10}>
              <p className="font-sans text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#4e4941] max-w-[46ch]">
                Slow mornings, home cooked Kumaoni meals, and open mountain
                views in Darima, Mukteshwar.
              </p>
            </RevealFade>
          </div>

          <RevealFade immediate delay={0.4} y={10}>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0 pt-1 w-full lg:w-auto">
              <Link
                href="/inquire"
                className="group inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 bg-wire-ink text-[#faf8f5] border border-wire-ink text-[10.5px] uppercase tracking-[0.2em] font-medium hover:bg-[#312d28] hover:border-[#312d28] transition-colors duration-300"
              >
                <span>Inquire Now</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/stay"
                className="inline-flex items-center justify-center min-h-[48px] px-7 bg-transparent text-wire-ink border border-wire-ink/35 text-[10.5px] uppercase tracking-[0.2em] font-medium hover:border-wire-ink hover:bg-wire-ink hover:text-[#faf8f5] transition-colors duration-300"
              >
                Explore Rooms
              </Link>
            </div>
          </RevealFade>
        </div>
      </div>
    </section>
  );
}
