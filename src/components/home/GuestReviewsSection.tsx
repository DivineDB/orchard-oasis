"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

interface GuestReview {
  id: string;
  quote: string;
  guest: string;
  location: string;
  date: string;
}

const SAMPLE_REVIEWS: GuestReview[] = [
  {
    id: "review-1",
    quote:
      "Waking up to clear mountain air, quiet mornings on the verandah, and home-cooked Kumaoni meals made this feel like our own home in the hills.",
    guest: "Ananya Verma",
    location: "New Delhi",
    date: "October 2025",
  },
  {
    id: "review-2",
    quote:
      "The stone house sits just off the beaten path. We walked to Chauli Ki Jali in the morning and spent the rest of the afternoon reading under the orchard trees.",
    guest: "Rohan Mehta",
    location: "Gurugram",
    date: "November 2025",
  },
  {
    id: "review-3",
    quote:
      "Warm hospitality without being intrusive. Simple, spotless rooms, good Wi-Fi for remote work, and evenings around the bonfire when the temperature dropped.",
    guest: "Priya & Kabir Nair",
    location: "Bengaluru",
    date: "December 2025",
  },
  {
    id: "review-4",
    quote:
      "Everything moves at an unhurried pace here. Fresh apricot jam at breakfast, long valley views from the porch, and genuine care from the hosts.",
    guest: "Siddharth Joshi",
    location: "Mumbai",
    date: "April 2026",
  },
  {
    id: "review-5",
    quote:
      "We stayed for four nights with our parents. The access road was straightforward, the heaters worked well at night, and everyone left well-rested.",
    guest: "Meera Kulkarni",
    location: "Pune",
    date: "February 2026",
  },
];

// Emil Kowalski's strong ease-out curve for crisp, natural settling
const EASE_OUT = [0.23, 1, 0.32, 1] as const;

/**
 * HOME SECTION 5: Guest Reviews
 * - Plain warm off-white outer section; natural-paper texture only on the slate-blue review box
 * - Uses Framer Motion AnimatePresence with strong ease-out, subtle blur crossfade,
 *   and hardware-accelerated transform strings per Emil Kowalski's motion principles
 * - Auto-advances every 5.5s (pauses on hover, focus, hidden tab, or when expanded)
 * - No prev/next arrow buttons or counters; minimal hairline pills + "View all reviews →"
 */
export function GuestReviewsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const current = SAMPLE_REVIEWS[activeIndex];

  useEffect(() => {
    if (isPaused || showAll) return;

    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setActiveIndex((prev) => (prev + 1) % SAMPLE_REVIEWS.length);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [isPaused, showAll]);

  const quoteInitial = shouldReduceMotion
    ? { opacity: 0 }
    : { opacity: 0, transform: "translateY(8px)", filter: "blur(2px)" };

  const quoteAnimate = shouldReduceMotion
    ? { opacity: 1 }
    : { opacity: 1, transform: "translateY(0px)", filter: "blur(0px)" };

  const quoteExit = shouldReduceMotion
    ? { opacity: 0 }
    : { opacity: 0, transform: "translateY(-6px)", filter: "blur(2px)" };

  return (
    <section
      id="reviews"
      aria-labelledby="guest-reviews-label"
      className="bg-wire-bg border-b border-wire-border py-12 md:py-16"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div className="wire-container space-y-3">
        {/* Main Editorial Split: Textured Slate-Blue Review Card + Vertical Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] gap-5 md:gap-6 items-stretch">
          {/* Left: Slate-Blue Paper Review Card */}
          <article className="paper-texture-slate text-[#1e2326] p-8 sm:p-12 md:p-14 flex flex-col justify-between min-h-[440px] sm:min-h-[520px] lg:min-h-[580px]">
            <div className="space-y-8 sm:space-y-10 max-w-xl">
              <h2
                id="guest-reviews-label"
                className="text-[11px] font-sans font-medium uppercase tracking-[0.16em] text-[#1e2326]/75"
              >
                Guest Reviews
              </h2>

              <AnimatePresence mode="wait" initial={false}>
                <motion.blockquote
                  key={current.id}
                  initial={quoteInitial}
                  animate={quoteAnimate}
                  exit={quoteExit}
                  transition={{
                    duration: shouldReduceMotion ? 0.2 : 0.42,
                    ease: EASE_OUT,
                  }}
                  className="font-editorial text-[26px] sm:text-[34px] md:text-[38px] font-normal leading-[1.2] tracking-[-0.01em] text-[#1e2326]"
                >
                  &ldquo;{current.quote}&rdquo;
                </motion.blockquote>
              </AnimatePresence>
            </div>

            {/* Bottom Attribution + View All Reviews Link */}
            <div className="pt-10 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${current.id}-meta`}
                  initial={quoteInitial}
                  animate={quoteAnimate}
                  exit={quoteExit}
                  transition={{
                    duration: shouldReduceMotion ? 0.2 : 0.36,
                    ease: EASE_OUT,
                  }}
                  className="space-y-0.5"
                >
                  <p className="text-sm font-medium text-[#1e2326]">
                    {current.guest}
                  </p>
                  <p className="text-xs text-[#1e2326]/70">
                    {current.location} · {current.date}
                  </p>
                </motion.div>
              </AnimatePresence>

              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                aria-expanded={showAll}
                className="text-xs font-medium text-[#1e2326]/85 underline underline-offset-4 hover:text-[#1e2326] transition-[color,transform] duration-[160ms] ease-out active:scale-[0.97] shrink-0 whitespace-nowrap cursor-pointer"
              >
                {showAll ? "Hide reviews ↑" : "View all reviews →"}
              </button>
            </div>
          </article>

          {/* Right: Sharp-Edged Vertical Property Photograph */}
          <div className="relative aspect-[3/4] lg:aspect-auto w-full min-h-[360px] lg:min-h-[580px] overflow-hidden rounded-none bg-[#232620]">
            <Image
              src="/img/porch.webp"
              alt="Quiet verandah and seating at Orchard Oasis Mukteshwar"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover rounded-none"
            />
          </div>
        </div>

        {/* Minimal Hairline Slider Pills */}
        <div
          className="flex items-center gap-1.5"
          role="tablist"
          aria-label="Select a guest review"
        >
          {SAMPLE_REVIEWS.map((review, idx) => (
            <button
              key={review.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Show review ${idx + 1} by ${review.guest}`}
              onClick={() => setActiveIndex(idx)}
              className="py-1.5 cursor-pointer group active:scale-[0.97] transition-transform duration-[160ms] ease-out"
            >
              <span
                className={`block h-[2px] transition-[width,background-color] duration-300 ease-out ${
                  idx === activeIndex
                    ? "w-6 bg-[#1e2326]"
                    : "w-2.5 bg-[#1e2326]/25 group-hover:bg-[#1e2326]/55"
                }`}
              />
            </button>
          ))}
        </div>

        {/* Expandable Grid of All 5 Sample Reviews */}
        <AnimatePresence initial={false}>
          {showAll && (
            <motion.div
              key="all-reviews-grid"
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, transform: "translateY(8px)" }
              }
              animate={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 1, transform: "translateY(0px)" }
              }
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, transform: "translateY(-4px)" }
              }
              transition={{ duration: 0.28, ease: EASE_OUT }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pt-3"
            >
              {SAMPLE_REVIEWS.map((review, idx) => (
                <motion.article
                  key={review.id}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, transform: "translateY(8px)" }
                  }
                  animate={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 1, transform: "translateY(0px)" }
                  }
                  transition={{
                    duration: 0.32,
                    delay: shouldReduceMotion ? 0 : idx * 0.05,
                    ease: EASE_OUT,
                  }}
                  className="paper-texture-slate text-[#1e2326] p-7 sm:p-8 flex flex-col justify-between gap-8"
                >
                  <blockquote className="font-editorial text-xl sm:text-[22px] font-normal leading-[1.3] text-[#1e2326]">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>

                  <div className="space-y-0.5 pt-4 border-t border-[#1e2326]/15">
                    <p className="text-sm font-medium text-[#1e2326]">
                      {review.guest}
                    </p>
                    <p className="text-xs text-[#1e2326]/70">
                      {review.location} · {review.date}
                    </p>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
