"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import {
  EDITORIAL_EASE,
  RevealFade,
  RevealLine,
} from "@/components/explore/ExploreMotion";

const STARS = [0, 1, 2, 3, 4] as const;

interface FinalInquiryBannerProps {
  backgroundImage?: string;
  objectPositionClass?: string;
  whatsAppMessage?: string;
  /** Visual variant: "wall" showcases the terracotta Aipan art unobstructed on the right. */
  variant?: "wall" | "classic";
}

/**
 * HOME / STAY / ABOUT / EXPLORE: Final Inquiry Banner
 * - "wall" (default for main homepage CTA): full-bleed terracotta brick & Kumaoni Aipan
 *   art illustration with warm chalk-ivory typography on the left, keeping the hanging
 *   circular art piece unobstructed on the right.
 * - "classic": atmospheric mountain backdrop with floating white guest review card.
 */
export function FinalInquiryBanner({
  backgroundImage = "/img/inquiry-cta-wall.webp",
  objectPositionClass = "object-[72%_50%]",
  whatsAppMessage = "Hi Orchard Oasis, I'd love to check availability and rates for a stay.",
  variant = "classic",
}: FinalInquiryBannerProps = {}) {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: false, amount: "some" });
  const reduced = useReducedMotion() ?? false;
  const isWall = variant === "wall";

  return (
    <section
      ref={sectionRef}
      aria-label="Plan Your Stay"
      className={`relative overflow-hidden border-t ${
        isWall
          ? "border-[#542219]/40 bg-[#6e2c21]"
          : "border-wire-border/70 bg-[#9aaab8]"
      }`}
    >
      {/* Backdrop with gentle settle */}
      <motion.div
        aria-hidden="true"
        initial={reduced ? { scale: 1 } : { scale: 1.04 }}
        animate={inView || reduced ? { scale: 1 } : { scale: 1.04 }}
        transition={{ duration: 1.2, ease: EDITORIAL_EASE }}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src={backgroundImage}
          alt=""
          fill
          quality={90}
          sizes="100vw"
          className={`object-cover ${objectPositionClass}`}
        />
        {isWall ? (
          <>
            <div className="absolute inset-0 bg-gradient-to-r from-[#28100b]/82 via-[#3a1710]/52 to-transparent lg:via-[#3a1710]/38" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#260f0a]/42 via-transparent to-[#260f0a]/16" />
          </>
        ) : (
          <>
            <div className="absolute inset-0 bg-gradient-to-r from-[#1a2229]/72 via-[#1f2931]/46 to-[#1a2229]/24" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1a2229]/45 via-transparent to-[#1a2229]/12" />
          </>
        )}
      </motion.div>

      {/* Content */}
      <div
        className={`relative z-10 wire-container ${
          isWall
            ? "py-20 sm:py-24 lg:py-28 min-h-[500px] lg:min-h-[560px] flex items-center"
            : "py-16 sm:py-20 lg:py-24"
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
          {/* Left: Eyebrow Badge, Headline, Copy, Buttons (and inline Aipan-chalk quote for wall variant) */}
          <div
            className={`${
              isWall ? "lg:col-span-7 max-w-[580px]" : "lg:col-span-6 max-w-xl"
            } space-y-5`}
          >
            <RevealFade delay={0.04} y={10}>
              <span
                className={`inline-flex items-center px-3.5 py-1.5 text-[10px] font-sans uppercase tracking-[0.24em] font-medium ${
                  isWall
                    ? "bg-[#fbf6ee]/95 text-[#3b1912] border border-[#fbf6ee]/40"
                    : "bg-[#faf8f5]/92 text-wire-ink"
                }`}
              >
                Plan Your Stay
              </span>
            </RevealFade>

            <h2
              className={`font-sans font-semibold leading-[1.06] tracking-[-0.03em] ${
                isWall
                  ? "text-[2.25rem] sm:text-[2.85rem] lg:text-[3.35rem] text-[#fbf6ee] drop-shadow-[0_2px_18px_rgba(26,9,6,0.3)]"
                  : "text-[2.1rem] sm:text-[2.65rem] lg:text-[3rem] text-[#faf8f5]"
              }`}
            >
              <RevealLine delay={0.1}>Come slow down in the</RevealLine>
              <RevealLine
                delay={0.2}
                className={`font-cormorant italic font-normal text-[1.18em] tracking-[-0.01em] ${
                  isWall ? "text-[#f2dcc0]" : "text-[#e9e2d6]"
                }`}
              >
                Kumaon hills.
              </RevealLine>
            </h2>

            <RevealFade delay={0.24} y={12}>
              <p
                className={`font-editorial text-[15.5px] sm:text-[17px] leading-[1.68] max-w-[44ch] ${
                  isWall ? "text-[#f6ece0]/92" : "text-[#f2eee7]/90"
                }`}
              >
                Share your preferred dates and we will reply personally with
                availability, room suggestions, and seasonal rates.
              </p>
            </RevealFade>

            <RevealFade delay={0.3} y={12}>
              <div className="flex flex-col sm:flex-row gap-3 pt-2 w-full sm:w-auto">
                <Link
                  href="/inquire"
                  className={`group inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 border text-[10.5px] uppercase tracking-[0.22em] font-medium transition-colors duration-300 ${
                    isWall
                      ? "bg-[#fbf6ee] text-[#2c120d] border-[#fbf6ee] hover:bg-[#f2dcc0] hover:border-[#f2dcc0]"
                      : "bg-[#faf8f5] text-wire-ink border-[#faf8f5] hover:bg-[#efe9de] hover:border-[#efe9de]"
                  }`}
                >
                  <span>Send Inquiry</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <a
                  href={`https://wa.me/917454806930?text=${encodeURIComponent(
                    whatsAppMessage
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 backdrop-blur-sm border text-[10.5px] uppercase tracking-[0.22em] font-medium transition-colors duration-300 ${
                    isWall
                      ? "bg-[#2c120d]/35 text-[#fbf6ee] border-[#fbf6ee]/55 hover:bg-[#fbf6ee]/15 hover:border-[#fbf6ee]"
                      : "bg-[#141311]/25 text-[#faf8f5] border-[#faf8f5]/55 hover:bg-[#faf8f5]/15 hover:border-[#faf8f5]"
                  }`}
                >
                  <span>WhatsApp</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </RevealFade>

            {/* Minimal Aipan-chalk guest quote inside left column so the art plate stays unobstructed */}
            {isWall && (
              <RevealFade delay={0.36} y={12}>
                <figure className="pt-6 mt-6 border-t border-[#fbf6ee]/22 max-w-[490px] space-y-3">
                  <blockquote className="font-hand text-[22px] sm:text-[26px] leading-[1.3] text-[#fbf6ee]/95">
                    &ldquo;Extremely peaceful, clean, and relaxing. It feels
                    like staying at a loved one&rsquo;s home.&rdquo;
                  </blockquote>
                  <figcaption className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                    <div
                      className="flex items-center gap-0.5 text-[#f0be59]"
                      aria-label="Rated 5 out of 5 stars"
                    >
                      {STARS.map((star) => (
                        <Star
                          key={star}
                          className="h-3.5 w-3.5 fill-current stroke-none"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-[#f2e2ce]/85">
                      Deepanshu Pandey &middot; Verified Guest
                    </span>
                  </figcaption>
                </figure>
              </RevealFade>
            )}
          </div>

          {/* Right: Unobstructed spacer for Aipan art plate on "wall" variant, or floating review card on "classic" */}
          {isWall ? (
            <div
              className="hidden lg:block lg:col-span-5"
              aria-hidden="true"
            />
          ) : (
            <div className="lg:col-span-6 lg:flex lg:justify-end">
              <motion.article
                initial={
                  reduced
                    ? { opacity: 1 }
                    : { opacity: 0, y: 20, scale: 0.98 }
                }
                animate={
                  inView || reduced
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 20, scale: 0.98 }
                }
                transition={{
                  duration: 0.72,
                  delay: 0.18,
                  ease: EDITORIAL_EASE,
                }}
                className="w-full max-w-[500px] bg-[#ffffff]/96 backdrop-blur-md border border-white/80 shadow-[0_24px_60px_-24px_rgba(16,20,24,0.38)] p-6 sm:p-9 space-y-5 sm:space-y-6"
              >
                <blockquote className="font-hand text-[23px] sm:text-[29px] leading-[1.3] sm:leading-[1.28] text-[#1c1b19]">
                  &ldquo;The atmosphere at Orchard Oasis Homestay is extremely
                  peaceful, clean, and relaxing. It feels like staying at a
                  loved one&rsquo;s home.&rdquo;
                </blockquote>

                <div className="flex flex-wrap items-end justify-between gap-4 border-t border-wire-border/60 pt-5">
                  <div className="space-y-0.5">
                    <p className="font-sans text-[13.5px] font-medium text-[#1c1b19]">
                      Deepanshu Pandey
                    </p>
                    <p className="font-sans text-[12px] text-[#7c766c]">
                      Verified Google Review &middot; Mukteshwar
                    </p>
                  </div>

                  <div
                    className="flex items-center gap-0.5 text-[#d4a017]"
                    aria-label="Rated 5 out of 5 stars"
                  >
                    {STARS.map((star, idx) => (
                      <motion.span
                        key={star}
                        initial={
                          reduced ? { opacity: 1 } : { opacity: 0, scale: 0.6 }
                        }
                        animate={
                          inView || reduced
                            ? { opacity: 1, scale: 1 }
                            : { opacity: 0, scale: 0.6 }
                        }
                        transition={{
                          duration: 0.35,
                          delay: 0.36 + idx * 0.05,
                          ease: EDITORIAL_EASE,
                        }}
                      >
                        <Star
                          className="h-4 w-4 fill-current stroke-none"
                          aria-hidden="true"
                        />
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.article>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
