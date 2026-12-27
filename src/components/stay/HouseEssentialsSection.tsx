"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef, type ReactNode } from "react";
import {
  EDITORIAL_EASE,
  RevealFade,
  RevealLine,
} from "@/components/explore/ExploreMotion";

/**
 * Hand-drawn monoline SVG glyphs that gently sketch themselves onto the
 * textured slate paper when scrolled into view.
 */
function AnimatedStroke({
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
        active
          ? { pathLength: 1, opacity: 1 }
          : { pathLength: 0, opacity: 0 }
      }
      transition={{ duration: 0.9, delay, ease: EDITORIAL_EASE }}
    />
  );
}

function AnimatedDot({
  cx,
  cy,
  r,
  delay,
  active,
  reduced,
}: {
  cx: number;
  cy: number;
  r: number;
  delay: number;
  active: boolean;
  reduced: boolean;
}) {
  if (reduced) {
    return <circle cx={cx} cy={cy} r={r} fill="currentColor" />;
  }
  return (
    <motion.circle
      cx={cx}
      cy={cy}
      r={r}
      fill="currentColor"
      initial={{ scale: 0, opacity: 0 }}
      animate={active ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
      transition={{ duration: 0.4, delay, ease: EDITORIAL_EASE }}
    />
  );
}

interface GlyphProps {
  active: boolean;
  delay: number;
  reduced: boolean;
}

function MealsGlyph({ active, delay, reduced }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-11 w-11 sm:h-13 sm:w-13 text-[#1e2326]"
      fill="none"
      aria-hidden="true"
    >
      <AnimatedStroke d="M6 27c0 8.5 7.4 13.5 18 13.5S42 35.5 42 27H6Z" delay={delay} active={active} reduced={reduced} />
      <AnimatedStroke d="M3 27h42" delay={delay + 0.12} active={active} reduced={reduced} />
      <AnimatedStroke d="M17 19c0-2.6 2-3.8 2-6.5" delay={delay + 0.25} active={active} reduced={reduced} width={1.15} />
      <AnimatedStroke d="M25 19c0-2.6 2-3.8 2-6.5" delay={delay + 0.34} active={active} reduced={reduced} width={1.15} />
      <AnimatedDot cx={33} cy={11} r={1.4} delay={delay + 0.52} active={active} reduced={reduced} />
    </svg>
  );
}

function SunRidgeGlyph({ active, delay, reduced }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-11 w-11 sm:h-13 sm:w-13 text-[#1e2326]"
      fill="none"
      aria-hidden="true"
    >
      <AnimatedStroke d="M3 34c7.2 0 10.2-11 17-11 5.4 0 7.6 5.6 13 5.6 4.8 0 7.4-4 12-4" delay={delay} active={active} reduced={reduced} />
      {reduced ? (
        <circle cx={29} cy={15.5} r={3.8} stroke="currentColor" strokeWidth={1.2} />
      ) : (
        <motion.circle
          cx={29}
          cy={15.5}
          r={3.8}
          stroke="currentColor"
          strokeWidth={1.2}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={active ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
          transition={{ duration: 0.75, delay: delay + 0.2, ease: EDITORIAL_EASE }}
        />
      )}
      <AnimatedDot cx={19} cy={11.5} r={1.3} delay={delay + 0.48} active={active} reduced={reduced} />
    </svg>
  );
}

function HearthGlyph({ active, delay, reduced }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-11 w-11 sm:h-13 sm:w-13 text-[#1e2326]"
      fill="none"
      aria-hidden="true"
    >
      <AnimatedStroke d="M24 41c-7 0-12-4.8-12-11.6 0-6.2 5-10.4 7.6-13.8.6 3.2 2.8 4.6 2.8 4.6s3.4-5.2 3.8-11.4c5.2 4.8 9.8 11 9.8 20 0 7.4-5 12.2-12 12.2Z" delay={delay} active={active} reduced={reduced} />
      <AnimatedStroke d="M24 35.5c-2.6 0-4.4-1.8-4.4-4.2 0-2.5 2-4.2 4.4-6.2 2.4 2 4.4 3.7 4.4 6.2 0 2.4-1.8 4.2-4.4 4.2Z" delay={delay + 0.22} active={active} reduced={reduced} width={1.15} />
      <AnimatedDot cx={17} cy={9} r={1.4} delay={delay + 0.5} active={active} reduced={reduced} />
    </svg>
  );
}

function BranchSignalGlyph({ active, delay, reduced }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-11 w-11 sm:h-13 sm:w-13 text-[#1e2326]"
      fill="none"
      aria-hidden="true"
    >
      <AnimatedStroke d="M24 41V16" delay={delay} active={active} reduced={reduced} />
      <AnimatedStroke d="M24 32l-9-7.5" delay={delay + 0.14} active={active} reduced={reduced} />
      <AnimatedStroke d="M24 34l9.5-7.8" delay={delay + 0.2} active={active} reduced={reduced} />
      <AnimatedStroke d="M24 25l-6.5-5.6" delay={delay + 0.28} active={active} reduced={reduced} />
      <AnimatedStroke d="M24 26l6.8-5.6" delay={delay + 0.34} active={active} reduced={reduced} />
      <AnimatedDot cx={24} cy={9} r={1.6} delay={delay + 0.54} active={active} reduced={reduced} />
    </svg>
  );
}

function PathGlyph({ active, delay, reduced }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-11 w-11 sm:h-13 sm:w-13 text-[#1e2326]"
      fill="none"
      aria-hidden="true"
    >
      <AnimatedStroke d="M14 41c2-9 12.5-9.5 14-17 .9-5-6-7-4.2-13" delay={delay} active={active} reduced={reduced} />
      <AnimatedStroke d="M29 41c-1.5-6.8 6.5-9 8-14.5" delay={delay + 0.18} active={active} reduced={reduced} width={1.15} />
      <AnimatedStroke d="M6 27l5.5-7 5 5.5" delay={delay + 0.28} active={active} reduced={reduced} width={1.2} />
      <AnimatedDot cx={29} cy={8.5} r={1.5} delay={delay + 0.5} active={active} reduced={reduced} />
    </svg>
  );
}

function PineGlyph({ active, delay, reduced }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-11 w-11 sm:h-13 sm:w-13 text-[#1e2326]"
      fill="none"
      aria-hidden="true"
    >
      <AnimatedStroke d="M24 6v36" delay={delay} active={active} reduced={reduced} />
      <AnimatedStroke d="M24 9l-7 8.5M24 9l7 8.5" delay={delay + 0.14} active={active} reduced={reduced} />
      <AnimatedStroke d="M24 18l-9 8.5M24 18l9 8.5" delay={delay + 0.26} active={active} reduced={reduced} />
      <AnimatedStroke d="M24 27l-10.5 8.5M24 27l10.5 8.5" delay={delay + 0.38} active={active} reduced={reduced} />
    </svg>
  );
}

interface EssentialItem {
  numeral: string;
  label: string;
  renderGlyph: (props: GlyphProps) => ReactNode;
  value: string;
  link?: {
    href: string;
    text: string;
  };
}

const HOUSE_ESSENTIALS: readonly EssentialItem[] = [
  {
    numeral: "i.",
    label: "Home-Cooked Meals",
    renderGlyph: (p) => <MealsGlyph {...p} />,
    value:
      "Fresh Kumaoni and North Indian meals prepared daily by Pawan and Rakesh. Share dietary preferences ahead of arrival.",
    link: {
      href: "/Our%20Kitchen%20Menu.pdf",
      text: "View Kitchen Menu",
    },
  },
  {
    numeral: "ii.",
    label: "Check-in & Check-out",
    renderGlyph: (p) => <SunRidgeGlyph {...p} />,
    value:
      "Standard check-in is from 1:00 PM and check-out is by 11:00 AM. Early arrivals or late departures can usually be arranged.",
  },
  {
    numeral: "iii.",
    label: "Warmth & Winter Comfort",
    renderGlyph: (p) => <HearthGlyph {...p} />,
    value:
      "Thick stone walls, layered wool blankets, and room heaters keep the rooms cozy through chilly Mukteshwar nights.",
  },
  {
    numeral: "iv.",
    label: "Wi-Fi & Quiet Work",
    renderGlyph: (p) => <BranchSignalGlyph {...p} />,
    value:
      "Reliable Wi-Fi across the property along with sunlit writing desks and quiet veranda corners for slow remote work.",
  },
  {
    numeral: "v.",
    label: "Parking & Local Cabs",
    renderGlyph: (p) => <PathGlyph {...p} />,
    value:
      "Trusted local taxis arranged for pickups from Kathgodam or Pantnagar, and for unhurried day drives around Mukteshwar.",
  },
  {
    numeral: "vi.",
    label: "Atmosphere & Privacy",
    renderGlyph: (p) => <PineGlyph {...p} />,
    value:
      "A peaceful hillside estate quiet after dusk — and the Mud House sits even further apart for uninterrupted solitude.",
  },
];

/**
 * STAY SECTION 4: Animated House Essentials Grid
 * Slate-blue recycled paper ground (.paper-texture-slate) matching Guest Reviews,
 * self-drawing monoline ink glyphs, and crisp mobile-first card pacing.
 */
export function HouseEssentialsSection() {
  const gridRef = useRef<HTMLDListElement>(null);
  const inView = useInView(gridRef, { once: false, amount: "some" });
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <section
      id="essentials"
      aria-labelledby="essentials-heading"
      className="scroll-mt-20 paper-texture-slate border-t border-[#1e2326]/18 py-20 sm:py-26 md:py-32 overflow-x-clip"
    >
      <div className="wire-container space-y-12 sm:space-y-16 md:space-y-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2.5 max-w-2xl">
            <RevealFade delay={0.04} y={10}>
              <p className="text-[10.5px] font-sans font-medium uppercase tracking-[0.22em] text-[#1e2326]/72">
                House Essentials
              </p>
            </RevealFade>
            <h2
              id="essentials-heading"
              className="font-cormorant font-medium text-[2.2rem] sm:text-4xl lg:text-[3.1rem] leading-[1.06] tracking-[-0.018em] text-[#1e2326]"
            >
              <RevealLine delay={0.1}>
                Practical details for an{" "}
                <em className="italic font-normal text-[#1e2326]/72">
                  easy stay.
                </em>
              </RevealLine>
            </h2>
          </div>

          <RevealFade delay={0.18} y={8}>
            <p className="font-editorial text-[14.5px] leading-[1.65] text-[#1e2326]/82 max-w-[34ch]">
              Thoughtful mountain hospitality, kept simple from arrival until
              departure.
            </p>
          </RevealFade>
        </div>

        {/* Continuous Architectural 3×2 Hairline Grid with Staggered Entrances */}
        <motion.dl
          ref={gridRef}
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={
            inView || prefersReduced
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 12 }
          }
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#1e2326]/18 bg-[#faf8f4]/52 backdrop-blur-[1px]"
        >
          {HOUSE_ESSENTIALS.map((item, idx) => {
            const delay = 0.08 + idx * 0.09;
            const visible = inView || prefersReduced;
            return (
              <motion.div
                key={item.label}
                initial={
                  prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }
                }
                animate={
                  visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
                }
                transition={{ duration: 0.55, delay, ease: EDITORIAL_EASE }}
                className="group flex flex-col justify-between p-8 sm:p-11 lg:p-12 border-r border-b border-[#1e2326]/18 lg:min-h-[280px] gap-6 sm:gap-8 transition-colors duration-500 ease-out hover:bg-[#faf8f4]/60"
              >
                <div className="space-y-4 sm:space-y-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      {item.renderGlyph({
                        active: inView,
                        delay: delay + 0.08,
                        reduced: prefersReduced,
                      })}
                    </div>
                    <motion.span
                      initial={
                        prefersReduced ? { opacity: 1 } : { opacity: 0, y: 4 }
                      }
                      animate={
                        visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 4 }
                      }
                      transition={{
                        duration: 0.45,
                        delay: delay + 0.14,
                        ease: EDITORIAL_EASE,
                      }}
                      className="font-editorial italic text-[15px] text-[#1e2326]/65"
                    >
                      {item.numeral}
                    </motion.span>
                  </div>

                  <div className="space-y-2">
                    <motion.dt
                      initial={
                        prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }
                      }
                      animate={
                        visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }
                      }
                      transition={{
                        duration: 0.5,
                        delay: delay + 0.18,
                        ease: EDITORIAL_EASE,
                      }}
                      className="font-cormorant font-medium text-[24px] sm:text-[26px] leading-tight tracking-[-0.01em] text-[#1e2326]"
                    >
                      {item.label}
                    </motion.dt>
                    <motion.dd
                      initial={
                        prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }
                      }
                      animate={
                        visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }
                      }
                      transition={{
                        duration: 0.55,
                        delay: delay + 0.24,
                        ease: EDITORIAL_EASE,
                      }}
                      className="font-editorial text-[14.5px] leading-[1.68] text-[#1e2326]/84"
                    >
                      {item.value}
                    </motion.dd>
                  </div>
                </div>

                {item.link ? (
                  <motion.a
                    href={item.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={
                      prefersReduced ? { opacity: 1 } : { opacity: 0, y: 6 }
                    }
                    animate={
                      visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }
                    }
                    transition={{
                      duration: 0.5,
                      delay: delay + 0.3,
                      ease: EDITORIAL_EASE,
                    }}
                    className="group/link inline-flex w-fit items-center gap-1.5 min-h-[44px] md:min-h-0 border-b border-[#1e2326]/45 pb-0.5 text-[10.5px] font-sans font-medium uppercase tracking-[0.18em] text-[#1e2326]/90 hover:text-[#1e2326] hover:border-[#1e2326] transition-colors duration-300"
                  >
                    <span>{item.link.text}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </motion.a>
                ) : (
                  <div aria-hidden="true" className="hidden lg:block h-4" />
                )}
              </motion.div>
            );
          })}
        </motion.dl>
      </div>
    </section>
  );
}
