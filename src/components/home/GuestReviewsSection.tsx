"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps/search/?api=1&query=The+Orchard+Oasis,+144+Bhatt+Estate,+Darima,+Mukteshwar,+Uttarakhand";

interface GuestReview {
  id: string;
  quote: string;
  guest: string;
  location: string;
  date: string;
}

const GOOGLE_REVIEWS: GuestReview[] = [
  {
    id: "review-1",
    quote:
      "Enjoyed staying in peaceful environment as opposed to hustle and bustle of the city. Pre Independence era property built by British, well maintained and WiFi connectivity. Cooks Pawan and Rakesh provide excellent home made food.",
    guest: "Deeplata Joshi",
    location: "5/5 on Google",
    date: "Recently",
  },
  {
    id: "review-2",
    quote:
      "It was a wonderful stay with my family, the rooms were clean and well maintained, the host were very friendly and supportive. Food preparation, presentation & servings was done professionally. I would like to stay once again at this offbeat homestay location.",
    guest: "Neeraj Bhatt",
    location: "5/5 on Google",
    date: "Recently",
  },
  {
    id: "review-3",
    quote:
      "The atmosphere at Orchard Oasis Homestay is extremely peaceful, clean, and relaxing. It feels like staying at a loved one's home. A special thank you to Pawan Pandey for his excellent food, a homelike taste. Many thanks to Rakesh ji.",
    guest: "Deepanshu Pandey",
    location: "5/5 on Google",
    date: "3 months ago",
  },
  {
    id: "review-4",
    quote:
      "Nice place for bird watchers and nature lovers. Mornings are fantastic, all one can hear are voices of various birds, sometimes barking deer calls. Owner Sanjeev uncle and his family are very kind, and Rakesh bhaiya and Pawan bhaiya are very helpful.",
    guest: "Gaurav Dubey",
    location: "5/5 on Google",
    date: "11 months ago",
  },
  {
    id: "review-5",
    quote: "Best home stay in Mukteshwar.",
    guest: "Roshan Kumar",
    location: "5/5 on Google",
    date: "6 months ago",
  },
];

// Bind short 1-2 letter words (e.g. "A", "I", "It", "a", "to", "of") to the next word
// using a non-breaking space so they never sit orphaned at the end of a line.
function preventOrphans(text: string): string {
  return text.replace(
    /(^|[\s\u201C])(A|I|a|an|at|by|in|is|it|It|of|on|or|to|my)\s+(?=\S)/g,
    "$1$2\u00A0"
  );
}

const REVIEW_PHOTOS = [
  {
    src: "/img/reviews-dusk.jpg",
    alt: "Guests enjoying the twilight valley lights from Orchard Oasis Mukteshwar",
  },
  {
    src: "/img/drive-photos/Living room x dining area/WhatsApp Image 2026-12-17 at 1.57.16 PM.jpeg",
    alt: "Warm living and dining area inside Orchard Oasis Mukteshwar",
  },
  {
    src: "/img/reviews-dog-clean.jpg",
    alt: "Friendly resident dog welcoming guests at Orchard Oasis Mukteshwar",
  },
  {
    src: "/img/reviews-birdwatching.jpg",
    alt: "Bird watching with binoculars overlooking the misty valley at Orchard Oasis Mukteshwar",
  },
  {
    src: "/img/reviews-ridge.jpg",
    alt: "Guest taking in wide mountain and cloud views from the ridge at Orchard Oasis Mukteshwar",
  },
] as const;

// Emil Kowalski's strong ease-out curve for crisp, natural settling
const EASE_OUT = [0.23, 1, 0.32, 1] as const;

/**
 * HOME SECTION 5: Guest Reviews
 * - Warm cream outer section (#ece6d8); natural-paper texture applied only on the slate-blue review box
 * - Uses Framer Motion AnimatePresence with strong ease-out, subtle blur crossfade,
 *   and hardware-accelerated transform strings per Emil Kowalski's motion principles
 * - Auto-advances reliably every 4.5s (pauses only when the tab is hidden; resets timer on manual pill click)
 * - "View all reviews →" links directly to Google Reviews
 */
export function GuestReviewsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const current = GOOGLE_REVIEWS[activeIndex];

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!document.hidden) {
        setActiveIndex((prev) => (prev + 1) % GOOGLE_REVIEWS.length);
      }
    }, 4500);

    return () => window.clearTimeout(timer);
  }, [activeIndex]);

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
      className="bg-[#ece6d8] border-b border-wire-border py-12 md:py-16"
    >
      <div className="wire-container space-y-3">
        {/* Main Editorial Split: Textured Slate-Blue Review Card + Vertical Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.22fr)_minmax(0,0.78fr)] gap-5 md:gap-6 items-stretch">
          {/* Left: Slate-Blue Paper Review Card (locked height to prevent layout shift/jitter) */}
          <article className="paper-texture-slate text-[#1e2326] p-6 sm:p-11 md:p-14 flex flex-col justify-between h-[410px] sm:h-[450px] lg:h-[560px] overflow-hidden">
            <div className="space-y-6 sm:space-y-8 max-w-xl flex-1 min-h-0 flex flex-col">
              <h2
                id="guest-reviews-label"
                className="text-[11px] font-sans font-medium uppercase tracking-[0.16em] text-[#1e2326]/75 shrink-0"
              >
                Guest Reviews
              </h2>

              <div className="flex-1 min-h-0 flex items-start overflow-hidden">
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
                    className="font-editorial text-[21px] sm:text-[26px] md:text-[29px] font-normal leading-[1.42] sm:leading-[1.38] md:leading-[1.35] tracking-[-0.012em] text-[#1e2326] max-w-[32ch] [text-wrap:pretty] -indent-[0.36em] pl-[0.36em]"
                  >
                    &ldquo;{preventOrphans(current.quote)}&rdquo;
                  </motion.blockquote>
                </AnimatePresence>
              </div>
            </div>

            {/* Bottom Attribution + Google Reviews Link */}
            <div className="pt-6 shrink-0 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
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

              <a
                href={GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-[#1e2326]/85 underline underline-offset-4 hover:text-[#1e2326] transition-[color,transform] duration-[160ms] ease-out active:scale-[0.97] shrink-0 whitespace-nowrap"
              >
                View all reviews →
              </a>
            </div>
          </article>

          {/* Right: Synced Photo Carousel — all slides mounted so images preload and crossfade instantly */}
          <div className="p-2 sm:p-3 bg-[#f7f4ed] border border-[#1e2326]/12 shadow-[0_1px_2px_rgba(28,27,25,0.04)] flex">
            <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto w-full min-h-[240px] lg:h-full overflow-hidden bg-[#eae5da]">
              {REVIEW_PHOTOS.map((photo, idx) => {
                const isActive = idx === activeIndex % REVIEW_PHOTOS.length;
                return (
                  <motion.div
                    key={photo.src}
                    aria-hidden={!isActive}
                    initial={false}
                    animate={
                      shouldReduceMotion
                        ? { opacity: isActive ? 1 : 0 }
                        : {
                            opacity: isActive ? 1 : 0,
                            scale: isActive ? 1 : 1.045,
                            filter: isActive ? "blur(0px)" : "blur(2px)",
                          }
                    }
                    transition={{
                      duration: shouldReduceMotion ? 0.2 : 0.62,
                      ease: EASE_OUT,
                    }}
                    className={`absolute inset-0 will-change-transform ${isActive ? "z-10" : "z-0 pointer-events-none"}`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      loading="eager"
                      quality={82}
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Minimal Hairline Slider Pills */}
        <div
          className="flex items-center gap-1.5"
          role="tablist"
          aria-label="Select a guest review"
        >
          {GOOGLE_REVIEWS.map((review, idx) => (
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
      </div>
    </section>
  );
}
