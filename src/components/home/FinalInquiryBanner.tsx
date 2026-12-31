"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import Image from "next/image";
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
  /** Visual variant: "wall" keeps the watercolor brick & Aipan art crisp and unobstructed. */
  variant?: "wall" | "classic";
}

/**
 * Global Inquiry Banner (Home / Stay / About / Explore)
 * - "wall": compact, minimal typography over the crisp solid terracotta brick & Aipan wall.
 * - "classic": atmospheric mountain backdrop with floating white guest review card.
 */
export function FinalInquiryBanner({
  backgroundImage = "/img/cta-brick-wall.webp",
  objectPositionClass = "object-[80%_50%]",
  whatsAppMessage = "Hi Orchard Oasis, I'd love to check availability and rates for a stay.",
  variant = "wall",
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
          ? "border-[#5e261b]/30 bg-[#8d3f2f]"
          : "border-wire-border/70 bg-[#9aaab8]"
      }`}
    >
      {/* Edge-to-edge crisp brick wall backdrop */}
      <motion.div
        aria-hidden="true"
        initial={reduced ? { scale: 1 } : { scale: 1.02 }}
        animate={inView || reduced ? { scale: 1 } : { scale: 1.02 }}
        transition={{ duration: 1.1, ease: EDITORIAL_EASE }}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src={backgroundImage}
          alt=""
          fill
          unoptimized
          sizes="100vw"
          className={`object-cover object-[72%_50%] ${
            isWall ? "lg:object-[80%_50%]" : objectPositionClass
          }`}
        />
        {isWall ? (
          <>
            <div className="absolute inset-0 bg-[#220d08]/28 sm:hidden" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#220d08]/58 via-[#220d08]/28 to-transparent lg:via-[#220d08]/16" />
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
            ? "py-12 sm:py-16 lg:py-20 min-h-[260px] sm:min-h-[320px] lg:min-h-[360px] flex items-center"
            : "py-16 sm:py-20 lg:py-24"
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full">
          {/* Refined editorial left copy + single confident CTA paired with quiet WhatsApp action */}
          <div
            className={`${
              isWall ? "lg:col-span-8 max-w-[640px]" : "lg:col-span-6 max-w-xl"
            } space-y-5`}
          >
            {isWall ? (
              <RevealFade delay={0.04} y={8}>
                <p className="inline-flex items-center gap-3 text-[10.5px] font-sans uppercase tracking-[0.22em] text-[#f2dcc0]/90">
                  <span
                    aria-hidden="true"
                    className="w-7 h-px bg-[#f2dcc0]/65 shrink-0"
                  />
                  <span>Mukteshwar &middot; Est. 1918</span>
                </p>
              </RevealFade>
            ) : (
              <RevealFade delay={0.04} y={10}>
                <span className="inline-flex items-center px-3.5 py-1.5 text-[10px] font-sans uppercase tracking-[0.24em] font-medium bg-[#faf8f5]/92 text-wire-ink">
                  Plan Your Stay
                </span>
              </RevealFade>
            )}

            <h2
              className={`font-sans font-semibold leading-[1.05] tracking-[-0.035em] ${
                isWall
                  ? "text-[1.9rem] sm:text-[2.55rem] lg:text-[3.05rem] text-[#fffaf2]"
                  : "text-[2.1rem] sm:text-[2.65rem] lg:text-[3rem] text-[#faf8f5]"
              }`}
            >
              <RevealLine delay={0.08}>Come slow down</RevealLine>
              <RevealLine
                delay={0.16}
                className={`font-cormorant italic font-normal text-[1.22em] leading-[1.06] tracking-[-0.01em] ${
                  isWall ? "text-[#f5e3c8]" : "text-[#e9e2d6]"
                }`}
              >
                in the Kumaon hills.
              </RevealLine>
            </h2>

            <RevealFade delay={0.22} y={10}>
              <p
                className={`font-sans text-[14px] sm:text-[15px] leading-[1.6] ${
                  isWall
                    ? "text-[#fff7eb]/88 max-w-[44ch]"
                    : "text-[#f2eee7]/90 max-w-[44ch]"
                }`}
              >
                Message us your dates and we&rsquo;ll help plan a quiet,
                unhurried stay in the orchard.
              </p>
            </RevealFade>

            <RevealFade delay={0.28} y={10}>
              <div className="pt-2">
                <a
                  href={`https://wa.me/917454806930?text=${encodeURIComponent(
                    whatsAppMessage
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group inline-flex items-center gap-3 pb-2.5 border-b-[1.5px] text-[12.5px] font-sans uppercase tracking-[0.16em] font-bold transition-opacity duration-300 hover:opacity-80 ${
                    isWall
                      ? "text-[#fffaf2] border-[#fffaf2]/85"
                      : "text-[#faf8f5] border-[#faf8f5]/85"
                  }`}
                >
                  <span>Book your stay</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 stroke-[2.25] transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </RevealFade>
          </div>

          {/* Right spacer keeps the hanging Aipan plaque completely clear */}
          {isWall ? (
            <div
              className="hidden lg:block lg:col-span-4"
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

