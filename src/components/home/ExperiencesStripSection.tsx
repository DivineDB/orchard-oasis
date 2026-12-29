"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const EDITORIAL_FILTER = "[filter:saturate(0.82)_contrast(0.95)_sepia(8%)]";

function useReveal(threshold = 0.14) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(
    () =>
      typeof window !== "undefined" &&
      typeof IntersectionObserver === "undefined"
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -32px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, visible } = useReveal();

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-[750ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * HOME SECTION 3: Life at the Orchard (Statement)
 * Asymmetric Japanese editorial magazine layout on warm sage-cream (#EAECE6).
 * Strictly left-aligned typography with 2-line headline aligned to the eyebrow
 * and 3 captionless, sharp-cornered photos with a cohesive warm muted tone.
 */
export function ExperiencesStripSection() {
  return (
    <section
      id="life-at-the-orchard"
      aria-label="Life at the Orchard"
      className="relative w-full bg-[#E9EBE4] paper-texture-sage border-b border-wire-border pt-20 pb-20 md:pt-28 md:pb-28 overflow-x-clip"
    >
      {/* Desktop Asymmetric Editorial Canvas (lg+) */}
      <div className="hidden lg:block relative max-w-[1440px] mx-auto">
        {/* Photo 1: Top-Right tall portrait */}
        <Reveal
          delay={120}
          className="absolute right-6 xl:right-12 -top-8 xl:-top-16 w-[300px] xl:w-[340px]"
        >
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-none bg-[#d8d9d2]">
            <Image
              src="/img/hero-day.webp"
              alt="Stone cottage nestled among terraced orchards and pine hillsides in Mukteshwar"
              fill
              quality={88}
              sizes="(min-width: 1280px) 340px, 300px"
              className={`object-cover rounded-none ${EDITORIAL_FILTER}`}
            />
          </div>
        </Reveal>

        {/* Photo 2: Mid-Left edge bleed, flush against the far-left edge */}
        <Reveal
          delay={180}
          className="absolute left-0 top-[42%] w-[200px] xl:w-[230px]"
        >
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-none bg-[#d8d9d2]">
            <Image
              src="/img/hero-night.webp"
              alt="Stone veranda warmly lit at night at Orchard Oasis"
              fill
              quality={85}
              sizes="(min-width: 1280px) 230px, 200px"
              className={`object-cover rounded-none ${EDITORIAL_FILTER}`}
            />
          </div>
        </Reveal>

        {/* Left-Aligned Text Hierarchy */}
        <div className="relative z-10 text-left">
          {/* Eyebrow + 2-Line Headline sharing the same left edge */}
          <Reveal className="ml-[15%] w-auto max-w-xl">
            <p className="text-[10.5px] xl:text-[11px] font-medium tracking-[0.16em] uppercase text-[#3B3934]">
              — LIFE AT THE ORCHARD
            </p>
            <h2 className="mt-8 xl:mt-10 font-sans font-semibold text-[30px] xl:text-[36px] leading-[1.12] tracking-[-0.03em] text-[#2B2824]">
              <span className="block md:whitespace-nowrap">Unhurried days,</span>
              <span className="block md:whitespace-nowrap font-cormorant italic font-normal text-[36px] xl:text-[44px] tracking-[-0.01em] text-[#6d675d]">
                shaped by the orchard.
              </span>
            </h2>
          </Reveal>

          {/* Body Copy: Narrow column shifted right (~32% from left edge) */}
          <Reveal
            delay={120}
            className="ml-[32%] mt-12 xl:mt-16 w-[280px] xl:w-[320px] space-y-6 text-[12px] xl:text-[13px] leading-relaxed text-[#4A443E]"
          >
            <p>
              A stay here is simple, quiet, and deeply tied to the hillside
              around it.
            </p>
            <p>
              Mornings begin slowly with orchard walks along stone terraces,
              cool pine air, and drifting mist across the Kumaon valley.
            </p>
            <p>
              Afternoons belong to unhurried reading and warm home-cooked meals
              carried straight from the kitchen to the sunlit veranda.
            </p>
            <p>
              As dusk settles over Mukteshwar, the house grows quiet beneath
              wide mountain skies—inviting you to linger a little longer.
            </p>
          </Reveal>

          {/* Photo 3: Bottom-Right peek sitting flush along the section bottom edge */}
          <Reveal
            delay={180}
            className="ml-[58%] mt-20 xl:mt-24 -mb-20 md:-mb-28 w-[220px] xl:w-[260px]"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-none bg-[#d8d9d2]">
              <Image
                src="/img/porch.webp"
                alt="Quiet sunlit veranda surrounded by potted plants and garden lawn"
                fill
                quality={85}
                sizes="(min-width: 1280px) 260px, 220px"
                className={`object-cover rounded-none ${EDITORIAL_FILTER}`}
              />
            </div>
          </Reveal>
        </div>
      </div>

      {/* Mobile & Tablet Clean Left-Aligned Stack (< lg) */}
      <div className="lg:hidden space-y-12 text-left">
        {/* 1. Eyebrow + Headline */}
        <Reveal className="px-6 sm:px-8 space-y-4">
          <p className="text-[10.5px] font-medium tracking-[0.18em] uppercase text-[#6d6962]">
            Life at the Orchard
          </p>
          <h2 className="font-sans font-semibold text-[28px] sm:text-[34px] leading-[1.12] tracking-[-0.03em] text-[#2B2824]">
            <span className="block">Unhurried days,</span>
            <span className="block font-cormorant italic font-normal text-[34px] sm:text-[42px] tracking-[-0.01em] text-[#6d675d]">
              shaped by the orchard.
            </span>
          </h2>
        </Reveal>

        {/* 2. Top-Right Photo (right-offset 88% width) */}
        <Reveal delay={80} className="w-[88%] ml-auto">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-none bg-[#d8d9d2]">
            <Image
              src="/img/hero-day.webp"
              alt="Stone cottage nestled among terraced orchards and pine hillsides in Mukteshwar"
              fill
              quality={85}
              sizes="88vw"
              className={`object-cover rounded-none ${EDITORIAL_FILTER}`}
            />
          </div>
        </Reveal>

        {/* 3. Comfortable editorial paragraphs */}
        <Reveal
          delay={120}
          className="px-6 sm:px-8 max-w-[40ch] sm:max-w-[44ch] space-y-5 font-editorial text-[16px] leading-[1.78] text-[#3d3933]"
        >
          <p>
            A stay here is simple, quiet, and deeply tied to the hillside around
            it.
          </p>
          <p>
            Mornings begin slowly with orchard walks along stone terraces, cool
            pine air, and drifting mist across the Kumaon valley.
          </p>
          <p>
            Afternoons belong to unhurried reading and warm home-cooked meals
            carried straight from the kitchen to the sunlit veranda.
          </p>
          <p>
            As dusk settles over Mukteshwar, the house grows quiet beneath wide
            mountain skies, inviting you to linger a little longer.
          </p>
        </Reveal>

        {/* 4. Mid-Left Photo (flush left, ~76% width) */}
        <Reveal delay={160} className="w-[76%] mr-auto">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-none bg-[#d8d9d2]">
            <Image
              src="/img/hero-night.webp"
              alt="Stone veranda warmly lit at night at Orchard Oasis"
              fill
              quality={85}
              sizes="76vw"
              className={`object-cover rounded-none ${EDITORIAL_FILTER}`}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
