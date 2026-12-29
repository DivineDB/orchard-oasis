"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";
import {
  EDITORIAL_EASE,
  RevealFade,
  RevealLine,
} from "@/components/explore/ExploreMotion";

interface SeasonEntry {
  id: string;
  marker: string;
  name: string;
  monthsLabel: string;
  stamp: string;
  temp: string;
  image: string;
  alt: string;
  note: string;
}

const SEASONS: readonly SeasonEntry[] = [
  {
    id: "spring",
    marker: "( 1 )",
    name: "Spring",
    monthsLabel: "Mar — Apr",
    stamp: "03 / 04",
    temp: "12° – 22°C",
    image: "/img/seasons/spring.webp",
    alt: "Blooming pink and white garden roses along the green terrace overlooking the misty hills of Mukteshwar",
    note: "Roses & plum blossoms return along the terraced slopes.",
  },
  {
    id: "summer",
    marker: "( 2 )",
    name: "Summer",
    monthsLabel: "May — Jun",
    stamp: "05 / 06",
    temp: "16° – 26°C",
    image: "/img/seasons/summer.webp",
    alt: "Freshly harvested peaches overflowing a woven basket and painted plate on a wooden table at Orchard Oasis",
    note: "Peaches & plums gathered fresh under wide mountain skies.",
  },
  {
    id: "monsoon",
    marker: "( 3 )",
    name: "Monsoon",
    monthsLabel: "Jul — Aug",
    stamp: "07 / 08",
    temp: "15° – 21°C",
    image: "/img/seasons/monsoon.webp",
    alt: "Thick white sea of monsoon clouds drifting through the misty green Kumaon valley",
    note: "A quiet sea of clouds drifts straight across the valley.",
  },
  {
    id: "autumn",
    marker: "( 4 )",
    name: "Autumn",
    monthsLabel: "Sep — Nov",
    stamp: "09 / 11",
    temp: "10° – 20°C",
    image: "/img/seasons/autumn.webp",
    alt: "Crisp snow-clad Himalayan skyline rising above pine trees and mountain roofs in Mukteshwar",
    note: "Razor-sharp air reveals every snow-clad Himalayan peak.",
  },
  {
    id: "winter",
    marker: "( 5 )",
    name: "Winter",
    monthsLabel: "Dec — Feb",
    stamp: "12 / 02",
    temp: "2° – 13°C",
    image: "/img/snow.webp",
    alt: "Orchard Oasis stone house and 1918 garden wall blanketed in fresh winter snowfall",
    note: "Frost on the 1918 gate, quiet snowfall & warm hearths.",
  },
] as const;

function SquareSeasonCell({
  season,
  isActive,
  onSelect,
  className = "",
}: {
  season: SeasonEntry;
  isActive: boolean;
  onSelect: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`View ${season.name} (${season.monthsLabel})`}
      aria-pressed={isActive}
      className={`group relative block aspect-square w-full overflow-hidden skeleton-parchment border transition-all duration-400 cursor-pointer ${
        isActive
          ? "border-[#5d1f1f] border-[1.5px] ring-2 ring-[#5d1f1f]/20 ring-offset-2 ring-offset-[#ece6d8] shadow-[0_14px_30px_-18px_rgba(93,31,31,0.4)]"
          : "border-wire-ink/15 hover:border-wire-ink/40"
      } ${className}`}
    >
      <Image
        src={season.image}
        alt={season.alt}
        fill
        quality={82}
        sizes="(max-width: 768px) 44vw, 280px"
        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.035]"
      />
      <span
        className={`pointer-events-none absolute top-2.5 left-2.5 text-[10.5px] font-sans font-medium tracking-[0.12em] px-2 py-0.5 transition-colors duration-300 ${
          isActive
            ? "bg-[#5d1f1f] text-[#faf8f4] shadow-sm"
            : "bg-[#faf8f4]/94 backdrop-blur-sm text-[#1c1b19] border border-[#1c1b19]/15 shadow-[0_2px_6px_rgba(28,27,25,0.08)]"
        }`}
      >
        {season.marker}
      </span>
    </button>
  );
}

/**
 * ABOUT SECTION 3: 5-Photo 3×3 Editorial Calendar Poster
 * Mirrors the exact checkerboard rhythm of the reference:
 * photos at (1) TL, (2) TM, (3) ML, (4) MR, (5) BM, with full unified title above,
 * quiet editorial micro-notes (a, b, c) and the interactive oxblood month stamp centered.
 */
export function OrchardSeasonsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const gridRef = useRef<HTMLDivElement>(null);
  const inView = useInView(gridRef, { once: false, amount: "some" });

  const active = SEASONS[activeIndex];

  const cellAnim = (delay: number) => ({
    initial: { opacity: 0, y: 14 },
    animate: inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 },
    transition: { duration: 0.55, delay, ease: EDITORIAL_EASE },
  });

  return (
    <section
      aria-labelledby="seasons-heading"
      className="paper-texture-cream border-y border-wire-border/80 py-14 sm:py-18 lg:py-22 overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-[920px] px-4 sm:px-6">
        {/* Full Unified Title */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8 sm:mb-10">
          <RevealFade delay={0.04} y={8}>
            <p className="text-[10.5px] font-sans font-medium uppercase tracking-[0.22em] text-[#575046]">
              Mukteshwar Calendar &middot; 2,285 m
            </p>
          </RevealFade>
          <h2
            id="seasons-heading"
            className="font-sans font-semibold text-[2rem] sm:text-[2.6rem] lg:text-[3rem] leading-[1.04] tracking-[-0.03em] text-[#1c1b19] sm:text-right"
          >
            <RevealLine delay={0.1}>
              Seasons of{" "}
              <em className="font-cormorant italic font-normal text-[1.2em] tracking-[-0.01em] text-[#625b50]">
                the year
              </em>
            </RevealLine>
          </h2>
        </div>

        {/* Desktop 3×3 Archival Checkerboard Calendar Grid */}
        <div
          ref={gridRef}
          className="hidden md:grid md:grid-cols-3 gap-5 lg:gap-6 items-stretch"
        >
          {/* Row 1, Col 1: (1) Spring */}
          <motion.div {...cellAnim(0.05)}>
            <SquareSeasonCell
              season={SEASONS[0]}
              isActive={activeIndex === 0}
              onSelect={() => setActiveIndex(0)}
            />
          </motion.div>

          {/* Row 1, Col 2: (2) Summer */}
          <motion.div {...cellAnim(0.1)}>
            <SquareSeasonCell
              season={SEASONS[1]}
              isActive={activeIndex === 1}
              onSelect={() => setActiveIndex(1)}
            />
          </motion.div>

          {/* Row 1, Col 3: Editorial Note 'a' */}
          <motion.div
            {...cellAnim(0.15)}
            className="flex flex-col justify-center p-4 lg:p-5 border-t border-wire-ink/12 space-y-3"
          >
            <span className="font-cormorant italic text-[19px] leading-none text-[#5d1f1f] font-medium block">
              a
            </span>
            <p className="font-sans text-[12.5px] leading-[1.68] text-[#353028]">
              Five distinct moods shape the orchard across twelve quiet months
              in Darima — from spring blossoms to winter frost.
            </p>
            <p className="font-sans font-medium text-[10px] uppercase tracking-[0.18em] text-[#575046] pt-1">
              Select any frame &darr;
            </p>
          </motion.div>

          {/* Row 2, Col 1: (3) Monsoon */}
          <motion.div {...cellAnim(0.2)}>
            <SquareSeasonCell
              season={SEASONS[2]}
              isActive={activeIndex === 2}
              onSelect={() => setActiveIndex(2)}
            />
          </motion.div>

          {/* Row 2, Col 2: Center Interactive Oxblood Stamp & Active Readout */}
          <motion.div
            {...cellAnim(0.25)}
            className="flex flex-col justify-between p-4 lg:p-6 border-y border-wire-ink/18"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                className="space-y-2.5 my-auto"
              >
                <p className="font-sans text-[10.5px] uppercase tracking-[0.2em] text-[#5d1f1f] font-medium tabular-nums">
                  {active.marker} &middot; {active.monthsLabel}
                </p>
                <p className="font-cormorant font-medium text-[2.75rem] leading-[0.95] tracking-[-0.015em] text-wire-ink">
                  {active.name}
                </p>
                <p className="font-editorial text-[14.5px] leading-[1.58] text-[#3e3932]">
                  {active.note}
                </p>
                <p className="font-sans font-medium text-[10.5px] tabular-nums tracking-[0.15em] uppercase text-[#5c554b] pt-0.5">
                  Typical {active.temp}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-between pt-3 border-t border-wire-ink/12">
              <span className="font-sans font-medium text-[10px] uppercase tracking-[0.18em] text-[#575046]">
                Months
              </span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={active.stamp}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                  className="inline-flex items-center justify-center bg-[#5d1f1f] text-[#faf8f4] font-cormorant text-[20px] tracking-[0.12em] tabular-nums px-4 py-1"
                >
                  {active.stamp}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Row 2, Col 3: (4) Autumn */}
          <motion.div {...cellAnim(0.3)}>
            <SquareSeasonCell
              season={SEASONS[3]}
              isActive={activeIndex === 3}
              onSelect={() => setActiveIndex(3)}
            />
          </motion.div>

          {/* Row 3, Col 1: Editorial Note 'c' */}
          <motion.div
            {...cellAnim(0.35)}
            className="flex flex-col justify-center p-4 lg:p-5 border-t border-wire-ink/12 space-y-3"
          >
            <span className="font-cormorant italic text-[19px] leading-none text-[#5d1f1f] font-medium block">
              c
            </span>
            <p className="font-sans text-[12.5px] leading-[1.68] text-[#353028]">
              Even as the seasons turn, the stone walls, thick quilts, and
              home-cooked meals keep their quiet rhythm.
            </p>
          </motion.div>

          {/* Row 3, Col 2: (5) Winter */}
          <motion.div {...cellAnim(0.4)}>
            <SquareSeasonCell
              season={SEASONS[4]}
              isActive={activeIndex === 4}
              onSelect={() => setActiveIndex(4)}
            />
          </motion.div>

          {/* Row 3, Col 3: Editorial Note 'b' */}
          <motion.div
            {...cellAnim(0.45)}
            className="flex flex-col justify-center p-4 lg:p-5 border-t border-wire-ink/12 space-y-3"
          >
            <span className="font-cormorant italic text-[19px] leading-none text-[#5d1f1f] font-medium block">
              b
            </span>
            <p className="font-sans text-[12.5px] leading-[1.68] text-[#353028]">
              Mornings open onto orchards, rolling monsoon mist, or razor-sharp
              Himalayan skies depending on when you arrive.
            </p>
          </motion.div>
        </div>

        {/* Mobile Clean Calendar View */}
        <div className="md:hidden space-y-5">
          <div className="flex items-center justify-between border-y border-wire-ink/15 py-3">
            <div>
              <p className="font-cormorant text-[26px] leading-none text-wire-ink">
                {active.name}
              </p>
              <p className="font-sans text-[10.5px] tabular-nums tracking-[0.14em] uppercase text-[#6d675d] mt-1">
                {active.monthsLabel} &middot; {active.temp}
              </p>
            </div>
            <span className="inline-flex items-center justify-center bg-[#5d1f1f] text-[#faf8f4] font-cormorant text-[18px] tracking-[0.12em] tabular-nums px-3 py-1">
              {active.stamp}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            {SEASONS.map((season, idx) => (
              <div
                key={season.id}
                className={idx === 4 ? "col-span-2 max-w-[52%] mx-auto w-full" : ""}
              >
                <SquareSeasonCell
                  season={season}
                  isActive={idx === activeIndex}
                  onSelect={() => setActiveIndex(idx)}
                />
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={active.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
              className="font-editorial text-[14.5px] leading-[1.68] text-[#3a352d] border-t border-wire-ink/15 pt-4 text-center"
            >
              {active.note}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Bottom Archival Caption */}
        <p className="mt-8 sm:mt-10 text-center font-sans font-medium text-[10.5px] uppercase tracking-[0.2em] text-[#5d1f1f]/90">
          archived at orchard oasis &middot; mukteshwar
        </p>
      </div>
    </section>
  );
}
