"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import {
  EDITORIAL_EASE,
  EditorialImageReveal,
  HairlineRule,
  ParallaxImageFrame,
  RevealFade,
  RevealLine,
} from "@/components/explore/ExploreMotion";
import { RoomWhatsAppWidget } from "@/components/stay/RoomWhatsAppWidget";
import { StayLightbox, type StayPhoto } from "@/components/stay/StayMotion";

interface MudGlyphProps {
  active: boolean;
  delay: number;
  reduced: boolean;
}

function MudStroke({
  d,
  delay,
  active,
  reduced,
  width = 1.25,
}: {
  d: string;
  delay: number;
  active: boolean;
  reduced: boolean;
  width?: number;
}) {
  if (reduced) {
    return (
      <path
        d={d}
        stroke="currentColor"
        strokeWidth={width}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    );
  }
  return (
    <motion.path
      d={d}
      stroke="currentColor"
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={
        active ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }
      }
      transition={{ duration: 0.9, delay, ease: EDITORIAL_EASE }}
    />
  );
}

function KitchenGlyph({ active, delay, reduced }: MudGlyphProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-12 w-12 sm:h-13 sm:w-13 text-[#26231f]"
      fill="none"
      aria-hidden="true"
    >
      <MudStroke d="M6 27c0 8.5 7.4 13.5 18 13.5S42 35.5 42 27H6Z" delay={delay} active={active} reduced={reduced} />
      <MudStroke d="M3 27h42" delay={delay + 0.12} active={active} reduced={reduced} />
      <MudStroke d="M17 19c0-2.6 2-3.8 2-6.5" delay={delay + 0.25} active={active} reduced={reduced} width={1.15} />
      <MudStroke d="M25 19c0-2.6 2-3.8 2-6.5" delay={delay + 0.34} active={active} reduced={reduced} width={1.15} />
      {reduced ? (
        <circle cx={33} cy={11} r={1.4} fill="currentColor" />
      ) : (
        <motion.circle cx={33} cy={11} r={1.4} fill="currentColor" initial={{ scale: 0, opacity: 0 }} animate={active ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }} transition={{ duration: 0.4, delay: delay + 0.5, ease: EDITORIAL_EASE }} />
      )}
    </svg>
  );
}

function WashroomGlyph({ active, delay, reduced }: MudGlyphProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-12 w-12 sm:h-13 sm:w-13 text-[#26231f]"
      fill="none"
      aria-hidden="true"
    >
      <MudStroke d="M24 9c0 0-10.5 12-10.5 19.5a10.5 10.5 0 0 0 21 0C34.5 21 24 9 24 9Z" delay={delay} active={active} reduced={reduced} />
      <MudStroke d="M19.5 28.5c0 2.8 1.9 4.8 4.5 5" delay={delay + 0.28} active={active} reduced={reduced} width={1.15} />
      <MudStroke d="M11 41c4 0 6.5-1.5 13-1.5s9 1.5 13 1.5" delay={delay + 0.36} active={active} reduced={reduced} width={1.15} />
    </svg>
  );
}

function SeclusionPineGlyph({ active, delay, reduced }: MudGlyphProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-12 w-12 sm:h-13 sm:w-13 text-[#26231f]"
      fill="none"
      aria-hidden="true"
    >
      <MudStroke d="M20 7v34" delay={delay} active={active} reduced={reduced} />
      <MudStroke d="M20 10l-6.5 8M20 10l6.5 8" delay={delay + 0.14} active={active} reduced={reduced} />
      <MudStroke d="M20 19l-8.5 8M20 19l8.5 8" delay={delay + 0.26} active={active} reduced={reduced} />
      <MudStroke d="M20 28l-10 8M20 28l10 8" delay={delay + 0.36} active={active} reduced={reduced} />
      <MudStroke d="M31 36c3.2-3 6-4 11-4" delay={delay + 0.42} active={active} reduced={reduced} width={1.15} />
      {reduced ? (
        <circle cx={35} cy={14} r={1.5} fill="currentColor" />
      ) : (
        <motion.circle cx={35} cy={14} r={1.5} fill="currentColor" initial={{ scale: 0, opacity: 0 }} animate={active ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }} transition={{ duration: 0.4, delay: delay + 0.54, ease: EDITORIAL_EASE }} />
      )}
    </svg>
  );
}

const MUD_HOUSE_PHOTOS: StayPhoto[] = [
  {
    src: "/img/stay/mud-exterior.webp",
    alt: "The secluded red-roofed Mud House perched alone on a forested Mukteshwar hillside ridge",
    caption:
      "Set apart on its own forested ridge — far from the main house and passing voices.",
  },
  {
    src: "/img/stay/mud-bedroom.webp",
    alt: "Hand-plastered earthen mud house bedroom with arched white timber ceiling, wooden bed, desk, and sunlit window",
    caption:
      "Hand-plastered mud walls, arched timber ceiling, sunlit window, and a wooden writing desk.",
  },
  {
    src: "/img/stay/mud-kitchen.webp",
    alt: "Separate private kitchen inside the mud house with gas stove, mini fridge, shelves, and deep-set mountain window",
    caption:
      "A separate private kitchen inside the cottage — gas stove, mini fridge, and pantry shelf.",
  },
  {
    src: "/img/stay/mud-clouds.webp",
    alt: "Thick white sea of clouds drifting through the Kumaon valley right outside the mud house",
    caption:
      "Mornings that open straight onto a drifting sea of clouds across the valley.",
  },
  {
    src: "/img/stay/mud-sitout.webp",
    alt: "Private outdoor hilltop bench and seating overlooking mist-filled mountain ridges",
    caption:
      "Your own quiet outdoor perch overlooking the hills — just wind, birdsong, and valley mist.",
  },
];

const MUD_HIGHLIGHTS: readonly {
  numeral: string;
  renderGlyph: (props: MudGlyphProps) => ReactNode;
  title: string;
  body: string;
}[] = [
  {
    numeral: "i.",
    renderGlyph: (p) => <KitchenGlyph {...p} />,
    title: "Separate Private Kitchen",
    body: "Cook on your own clock with a dedicated gas stove, mini fridge, counter space, and basic essentials — completely separate from the main house.",
  },
  {
    numeral: "ii.",
    renderGlyph: (p) => <WashroomGlyph {...p} />,
    title: "Private Washroom",
    body: "A dedicated, unshared washroom exclusively for the Mud House, giving you complete autonomy from morning tea until nightfall.",
  },
  {
    numeral: "iii.",
    renderGlyph: (p) => <SeclusionPineGlyph {...p} />,
    title: "True Peace, Far From People",
    body: "Tucked away down a quiet slope with its own outdoor sit-out and cloud-valley views — made for writers, solo retreats, and couples seeking real silence.",
  },
] as const;

/**
 * STAY SECTION 3: Dedicated Featured Mud House Sanctuary
 * Distinct warm recycled-paper texture, panoramic exterior hero,
 * 3-column architectural highlights (private kitchen, private washroom, true seclusion),
 * and curated editorial photo gallery with lightbox.
 */
export function MudHouseSection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);
  const pillarsInView = useInView(pillarsRef, { once: false, amount: "some" });
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <section
      id="mud-house"
      aria-labelledby="mud-house-heading"
      className="scroll-mt-20 paper-texture-cream border-y border-wire-border/80 py-22 sm:py-28 lg:py-36"
    >
      <div className="wire-container space-y-16 sm:space-y-20 md:space-y-24">
        {/* Editorial Intro Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end">
          <div className="lg:col-span-7 space-y-3.5 sm:space-y-4">
            <RevealFade delay={0.04} y={10}>
              <p className="text-[10.5px] sm:text-[11px] font-mono uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#6d675d]">
                Private Sanctuary &middot; Standalone Cottage
              </p>
            </RevealFade>
            <h2
              id="mud-house-heading"
              className="font-sans font-semibold text-[2.1rem] sm:text-[2.7rem] lg:text-[3.25rem] leading-[1.06] tracking-[-0.03em] text-wire-ink"
            >
              <RevealLine delay={0.1}>The Mud House</RevealLine>
              <RevealLine
                delay={0.2}
                className="font-cormorant italic font-normal text-[1.16em] tracking-[-0.01em] text-[#625b50]"
              >
                true peace, far from everyone else.
              </RevealLine>
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-4 lg:pb-1">
            <RevealFade delay={0.24} y={12}>
              <p className="font-editorial text-[15.5px] leading-[1.72] text-[#3f3a33]">
                Built with natural hand-plastered earth walls on its own quiet
                corner of the hillside, the Mud House is designed for someone
                who wants to disappear from the noise for a while. No shared
                corridors, no foot traffic — just your own kitchen, private
                washroom, and an uninterrupted ridge of trees and clouds.
              </p>
            </RevealFade>
          </div>
        </div>

        {/* Hero Panoramic Exterior */}
        <figure className="space-y-3">
          <ParallaxImageFrame
            delay={0.12}
            className="group relative w-full aspect-[4/3] sm:aspect-[16/10] md:aspect-[16/8.2] max-h-[560px] skeleton-parchment border border-wire-ink/15"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(0)}
              aria-label="View The Mud House exterior fullscreen"
              className="relative block h-full w-full cursor-zoom-in text-left"
            >
              <Image
                src={MUD_HOUSE_PHOTOS[0].src}
                alt={MUD_HOUSE_PHOTOS[0].alt}
                fill
                quality={85}
                sizes="(max-width: 1440px) 100vw, 1360px"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
            </button>
          </ParallaxImageFrame>
          <RevealFade delay={0.18} y={6}>
            <figcaption className="text-[11px] font-sans tracking-[0.08em] uppercase text-[#6d675d]">
              {MUD_HOUSE_PHOTOS[0].caption}
            </figcaption>
          </RevealFade>
        </figure>

        {/* 3-Column What It Provides Strip */}
        <div className="space-y-8" ref={pillarsRef}>
          <HairlineRule className="bg-wire-ink/20" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {MUD_HIGHLIGHTS.map((item, idx) => (
              <RevealFade
                key={item.title}
                delay={0.08 + idx * 0.08}
                y={16}
                className="space-y-4 border-b border-wire-ink/15 pb-7 md:border-b-0 md:pb-0 last:border-b-0 last:pb-0"
              >
                <div className="flex items-start justify-between gap-4">
                  {item.renderGlyph({
                    active: pillarsInView,
                    delay: 0.1 + idx * 0.12,
                    reduced: prefersReduced,
                  })}
                  <span className="font-editorial italic text-[15px] text-[#6d675d]">
                    {item.numeral}
                  </span>
                </div>
                <h3 className="font-cormorant font-medium text-[26px] leading-tight tracking-[-0.015em] text-wire-ink">
                  {item.title}
                </h3>
                <p className="font-sans text-[14px] leading-[1.7] text-[#474139]">
                  {item.body}
                </p>
              </RevealFade>
            ))}
          </div>
          <HairlineRule className="bg-wire-ink/20" />
        </div>

        {/* Curated Mud House Interior & View Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
          {/* Bedroom (wide) */}
          <figure className="md:col-span-7 space-y-2.5">
            <EditorialImageReveal
              delay={0.08}
              className="group relative aspect-[4/3] sm:aspect-[16/10] w-full bg-[#dcd4c4] border border-wire-ink/15"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(1)}
                aria-label="View Mud House bedroom fullscreen"
                className="relative block h-full w-full cursor-zoom-in"
              >
                <Image
                  src={MUD_HOUSE_PHOTOS[1].src}
                  alt={MUD_HOUSE_PHOTOS[1].alt}
                  fill
                  quality={85}
                  sizes="(max-width: 768px) 100vw, 58vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              </button>
            </EditorialImageReveal>
            <figcaption className="text-[12px] font-editorial text-[#4e473e]">
              Earthen bedroom with sunlit window &amp; writing desk
            </figcaption>
          </figure>

          {/* Private Kitchen */}
          <figure className="md:col-span-5 space-y-2.5">
            <EditorialImageReveal
              delay={0.16}
              className="group relative aspect-[4/3] md:aspect-[16/14] w-full bg-[#dcd4c4] border border-wire-ink/15"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(2)}
                aria-label="View Mud House private kitchen fullscreen"
                className="relative block h-full w-full cursor-zoom-in"
              >
                <Image
                  src={MUD_HOUSE_PHOTOS[2].src}
                  alt={MUD_HOUSE_PHOTOS[2].alt}
                  fill
                  quality={85}
                  sizes="(max-width: 768px) 100vw, 42vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              </button>
            </EditorialImageReveal>
            <figcaption className="text-[12px] font-editorial text-[#4e473e]">
              Separate private kitchen &mdash; stove, fridge &amp; pantry
            </figcaption>
          </figure>

          {/* Valley Clouds */}
          <figure className="md:col-span-6 space-y-2.5">
            <EditorialImageReveal
              delay={0.12}
              className="group relative aspect-[4/3] sm:aspect-[16/10] w-full bg-[#dcd4c4] border border-wire-ink/15"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(3)}
                aria-label="View cloud valley from the Mud House fullscreen"
                className="relative block h-full w-full cursor-zoom-in"
              >
                <Image
                  src={MUD_HOUSE_PHOTOS[3].src}
                  alt={MUD_HOUSE_PHOTOS[3].alt}
                  fill
                  quality={85}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              </button>
            </EditorialImageReveal>
            <figcaption className="text-[12px] font-editorial text-[#4e473e]">
              Morning cloud sea viewed straight from the roof edge
            </figcaption>
          </figure>

          {/* Outdoor Sit-out */}
          <figure className="md:col-span-6 space-y-2.5">
            <EditorialImageReveal
              delay={0.2}
              className="group relative aspect-[4/3] sm:aspect-[16/10] w-full bg-[#dcd4c4] border border-wire-ink/15"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(4)}
                aria-label="View private outdoor sit-out fullscreen"
                className="relative block h-full w-full cursor-zoom-in"
              >
                <Image
                  src={MUD_HOUSE_PHOTOS[4].src}
                  alt={MUD_HOUSE_PHOTOS[4].alt}
                  fill
                  quality={85}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              </button>
            </EditorialImageReveal>
            <figcaption className="text-[12px] font-editorial text-[#4e473e]">
              Private hillside bench above the valley mist
            </figcaption>
          </figure>
        </div>

        {/* Bottom Summary & Inline WhatsApp Booking Widget */}
        <RevealFade delay={0.12} y={14}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start border-t border-wire-ink/20 pt-10 sm:pt-12">
            <div className="lg:col-span-5 flex flex-col gap-6 lg:pt-7">
              <div>
                <p className="text-[10px] font-sans uppercase tracking-[0.18em] text-[#6d675d]">
                  Ideal For
                </p>
                <p className="font-editorial text-[15.5px] text-wire-ink">
                  Solo retreats, writers &amp; couples seeking solitude
                </p>
              </div>
              <div>
                <p className="text-[10px] font-sans uppercase tracking-[0.18em] text-[#6d675d]">
                  Occupancy
                </p>
                <p className="font-editorial text-[15.5px] text-wire-ink">
                  Up to 2 Guests &middot; Self-contained cottage
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <RoomWhatsAppWidget
                idPrefix="mud-house"
                roomLabel="The Mud House (standalone private cottage with separate kitchen & washroom)"
                maxGuests={2}
                ctaLabel="Book The Mud House"
                className="pt-0"
              />
            </div>
          </div>
        </RevealFade>
      </div>

      <StayLightbox
        photos={MUD_HOUSE_PHOTOS}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
        title="The Mud House"
      />
    </section>
  );
}

