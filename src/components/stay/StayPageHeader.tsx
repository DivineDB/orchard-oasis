import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import {
  ParallaxImageFrame,
  RevealFade,
  RevealLine,
} from "@/components/explore/ExploreMotion";
import { StaySectionNav } from "@/components/stay/StayMotion";

/**
 * STAY SECTION 1: Editorial Page Header
 * Introduces the 4 heritage house rooms and the secluded mud house.
 */
export function StayPageHeader() {
  return (
    <section className="bg-wire-bg pt-16 sm:pt-20 md:pt-28 pb-18 sm:pb-22 md:pb-28 border-b border-wire-border/70">
      <div className="wire-container space-y-14 sm:space-y-16 md:space-y-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 sm:gap-12">
          <div className="space-y-3.5 sm:space-y-4 max-w-3xl">
            <RevealFade immediate delay={0.04} y={10}>
              <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#8c8a84]">
                The Stay &middot; 4 Heritage Rooms &amp; 1 Mud House
              </p>
            </RevealFade>
            <h1 className="font-sans font-semibold text-[2rem] sm:text-[2.7rem] lg:text-[3.35rem] leading-[1.08] tracking-[-0.03em] text-wire-ink">
              <RevealLine immediate delay={0.12}>
                Rooms &amp; quiet spaces
              </RevealLine>
              <RevealLine
                immediate
                delay={0.22}
                className="font-cormorant italic font-normal text-[1.16em] tracking-[-0.01em] text-[#6d675d]"
              >
                crafted for unhurried mountain nights.
              </RevealLine>
            </h1>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-5 max-w-sm">
            <RevealFade immediate delay={0.28} y={14}>
              <p className="font-editorial text-[15px] leading-[1.68] text-[#4a4843] lg:text-right">
                Stay inside our stone-and-timber Kumaoni house, or step further
                down the ridge into a private earthen mud house built for true
                silence.
              </p>
            </RevealFade>
            <RevealFade immediate delay={0.32} y={10} className="w-fit">
              <a
                href="/Our%20Kitchen%20Menu.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-fit items-center gap-2 min-h-[44px] sm:min-h-[40px] px-4 border border-wire-ink/25 bg-[#faf8f5] text-[10.5px] font-sans font-medium uppercase tracking-[0.18em] text-wire-ink hover:border-wire-ink hover:bg-wire-ink hover:text-[#faf8f5] transition-colors duration-300"
              >
                <span>Our Food Menu</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </RevealFade>
            <RevealFade immediate delay={0.38} y={10}>
              <StaySectionNav />
            </RevealFade>
          </div>
        </div>

        <figure className="space-y-3">
          <ParallaxImageFrame
            immediate
            delay={0.26}
            className="w-full aspect-[4/3] sm:aspect-[16/9] md:aspect-[21/9] max-h-[540px] bg-wire-slot border border-wire-border/60"
          >
            <Image
              src="/img/porch.webp"
              alt="Heritage stone and timber exterior of Orchard Oasis surrounded by green lawns and mountain mist"
              fill
              priority
              quality={85}
              sizes="(max-width: 1440px) 100vw, 1360px"
              className="object-cover object-center"
            />
          </ParallaxImageFrame>
          <RevealFade immediate delay={0.32} y={6}>
            <figcaption className="text-[11px] font-sans tracking-[0.08em] uppercase text-[#8c8a84]">
              The Main House Veranda &mdash; 144 Bhatt Estate, Darima, Mukteshwar
            </figcaption>
          </RevealFade>
        </figure>
      </div>
    </section>
  );
}
