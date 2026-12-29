import Image from "next/image";
import {
  HairlineRule,
  ParallaxImageFrame,
  RevealFade,
  RevealLine,
} from "@/components/explore/ExploreMotion";

/**
 * ABOUT SECTION 1: Story Split
 * Luxury editorial introduction matching Orchard Oasis's warm minimal palette.
 */
export function StorySplitSection() {
  return (
    <section
      aria-labelledby="our-story-heading"
      className="bg-[#FAF7F2] pt-10 sm:pt-14 md:pt-20 lg:pt-24 pb-12 md:pb-20 border-b border-wire-border/70"
    >
      <div className="wire-container grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div className="md:col-span-7 space-y-6 lg:space-y-8">
          <RevealFade immediate delay={0.05} y={10}>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#8c8a84]">
              Our Story &middot; Est. 1918
            </p>
          </RevealFade>

          <h1
            id="our-story-heading"
            className="font-sans font-semibold text-[2.1rem] sm:text-[2.75rem] lg:text-[3.45rem] leading-[1.06] tracking-[-0.03em] text-[#2B2824]"
          >
            <RevealLine immediate delay={0.12}>
              A stone home
            </RevealLine>
            <RevealLine
              immediate
              delay={0.22}
              className="font-cormorant italic font-normal text-[1.18em] tracking-[-0.01em] text-[#6d675d]"
            >
              kept across generations.
            </RevealLine>
          </h1>

          <HairlineRule delay={0.28} className="max-w-[120px]" />

          <div className="space-y-4 font-sans text-[14.5px] sm:text-[15.5px] text-[#4a453e] leading-[1.82] tracking-[0.008em] max-w-[52ch]">
            <RevealFade immediate delay={0.3} y={14}>
              <p>
                Built in stone on a quiet slope in Darima, Orchard Oasis began
                as a family mountain home surrounded by terraced fruit trees.
                Over a century later, the same thick walls, timber ceilings, and
                open skies still define the rhythm of every day here.
              </p>
            </RevealFade>
            <RevealFade immediate delay={0.38} y={14}>
              <p>
                We restored the house with care rather than haste, preserving
                its lived-in character while making space for travelers seeking
                rest, fresh Kumaoni food, and unhurried time in the hills.
              </p>
            </RevealFade>
          </div>
        </div>

        <div className="md:col-span-5">
          <ParallaxImageFrame
            immediate
            delay={0.2}
            className="aspect-[4/5] sm:aspect-[3/4] max-h-[580px] w-full bg-[#efeae1] border border-wire-border/60"
          >
            <Image
              src="/img/family-plaque.jpg"
              alt="The ivy covered 1918 stone boundary plaque at Orchard Oasis Mukteshwar"
              fill
              priority
              quality={85}
              sizes="(max-width: 768px) 100vw, 42vw"
              className="object-cover object-center"
            />
          </ParallaxImageFrame>
        </div>
      </div>
    </section>
  );
}
