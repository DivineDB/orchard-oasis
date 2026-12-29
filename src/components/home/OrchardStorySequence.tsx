"use client";

import { useRef } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

const APPLE_FILTER =
  "[filter:saturate(0.75)_contrast(0.90)_sepia(0.10)_brightness(1.04)]";
// Subtle warm editorial balance for the crisp 2K transparent PNG trees
const BOTANICAL_FILTER = "[filter:saturate(0.92)_sepia(0.06)]";

// 4 static muted red apples positioned inside the leaf clusters of
// public/img/branch-right.png (2336×1752 transparent PNG).
const BRANCH_STATIC_APPLES = [
  { left: "48%", top: "38%", size: 24, rot: -10, delay: 2.55 },
  { left: "60%", top: "18%", size: 23, rot: 8, delay: 2.68 },
  { left: "76%", top: "28%", size: 22, rot: -7, delay: 2.81 },
  { left: "88%", top: "20%", size: 21, rot: 12, delay: 2.94 },
];

// Organic branch-by-branch radial growth nodes for tree-left.png (1752×2336)
// Originates from trunk base (bottom-left) outward through each bough & crown.
const LEFT_TREE_GROW_NODES = [
  { cx: 300, cy: 2240, r: 620, delay: 0.45, dur: 1.0 },   // trunk base
  { cx: 390, cy: 1700, r: 620, delay: 0.85, dur: 1.15 },  // fork / lower stem
  { cx: 260, cy: 1120, r: 680, delay: 1.25, dur: 1.25 },  // left lower bough
  { cx: 1090, cy: 1260, r: 840, delay: 1.38, dur: 1.35 }, // right sweeping limb
  { cx: 770, cy: 800, r: 820, delay: 1.55, dur: 1.4 },    // central crown
  { cx: 910, cy: 330, r: 900, delay: 1.82, dur: 1.45 },   // top blossom tips
  { cx: 880, cy: 1168, r: 1750, delay: 2.05, dur: 1.6 },  // soft complete settle
];

// Organic branch-by-branch radial growth nodes for branch-right.png (2336×1752)
// Originates from right trunk entry outward along the S-curve into every twig.
const RIGHT_BRANCH_GROW_NODES = [
  { cx: 2220, cy: 1540, r: 680, delay: 0.65, dur: 1.0 },  // right trunk entry
  { cx: 1870, cy: 1140, r: 720, delay: 1.02, dur: 1.15 }, // primary S-curve elbow
  { cx: 1920, cy: 420, r: 860, delay: 1.32, dur: 1.35 },  // upper-right crown
  { cx: 1350, cy: 730, r: 860, delay: 1.48, dur: 1.4 },   // central arching bough
  { cx: 1260, cy: 1260, r: 700, delay: 1.62, dur: 1.25 }, // lower-middle twig
  { cx: 650, cy: 1120, r: 960, delay: 1.85, dur: 1.45 },  // far-left reaching tips
  { cx: 1168, cy: 876, r: 1850, delay: 2.1, dur: 1.6 },   // soft complete settle
];

/**
 * Continuous scroll-linked two-section editorial sequence with unified
 * luxury-editorial reveal choreography (LUXURY_EASE = [0.22, 1, 0.36, 1]):
 *   - Directional clip-path tree unfurls triggered once on viewport entry
 *   - Subtle scroll parallax + calm offset idle sways on inner wrappers
 *   - Staggered branch apple blooms after unfurling
 *   - Masked editorial paragraph reveals + left-to-right sage highlight sweep
 *   - Scrubbed gravity-based falling apples dropping into the stoneware plate
 */
export function OrchardStorySequence() {
  const containerRef = useRef<HTMLElement>(null);
  const storyStageRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());

  // Replay tree unfurl every time the user enters the Orchard Story section,
  // while keeping trees visible across both Section 1 and Section 2.
  const isStoryInView = useInView(containerRef, { once: false, amount: "some" });
  const showIntro = shouldReduceMotion || isStoryInView;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  // ---- Outer scroll parallax (kept completely separate from reveal/sway) ----
  const leftTreeY = useTransform(smooth, [0, 1], [18, -18]);
  const rightBranchX = useTransform(smooth, [0, 1], [0, -16]);
  const rightBranchY = useTransform(smooth, [0, 1], [0, 22]);

  // ---- Apple A (Lead apple, 28px): starts at 46vh, lands in plate ----
  const appleAY = useTransform(
    smooth,
    [0.18, 0.25, 0.58, 0.72, 0.76, 0.8],
    ["0vh", "2vh", "62vh", "100vh", "97.5vh", "100vh"]
  );
  const appleAX = useTransform(
    smooth,
    [0.18, 0.25, 0.58, 0.8],
    ["0px", "-6px", "-36px", "-12px"]
  );
  const appleARotate = useTransform(smooth, [0.18, 0.8], [-14, 196]);
  const appleAScaleY = useTransform(
    smooth,
    [0.7, 0.73, 0.76, 0.8],
    [1, 0.92, 1.03, 1]
  );

  // ---- Apple B (Trailing apple, 25px — ~10% smaller): staggered +0.04 ----
  const appleBY = useTransform(
    smooth,
    [0.22, 0.29, 0.62, 0.76, 0.8, 0.84],
    ["0vh", "1.5vh", "60vh", "96vh", "94vh", "96vh"]
  );
  const appleBX = useTransform(smooth, [0.22, 0.84], ["0px", "18px"]);
  const appleBRotate = useTransform(smooth, [0.22, 0.84], [18, -138]);

  // ---- Plate impact reveal (Section 2 right side) ----
  const plateOpacity = useTransform(smooth, [0.58, 0.74], [0, 1]);
  const plateScale = useTransform(smooth, [0.58, 0.74], [0.9, 1]);
  const plateRotate = useTransform(smooth, [0.58, 0.74], [-5, 0]);
  const plateY = useTransform(smooth, [0.58, 0.74], [24, 0]);

  // ---- Staggered "Home-Cooked Meals" text block reveal ----
  const mealTextOpacity = useTransform(smooth, [0.66, 0.82], [0, 1]);
  const mealTextY = useTransform(smooth, [0.66, 0.82], [18, 0]);

  const maskedParagraphProps = (delay: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: showIntro ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
          transition: { duration: 1.2, delay, ease: LUXURY_EASE },
        };

  const mobileRevealProps = (delay: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18, filter: "blur(3px)" },
          whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
          viewport: { once: true, amount: "some" as const },
          transition: { duration: 1.05, delay, ease: LUXURY_EASE },
        };

  return (
    <section
      ref={containerRef}
      id="the-vibe"
      aria-label="Orchard Story and Home-Cooked Meals"
      className="relative w-full paper-texture-sage overflow-x-clip overflow-y-visible"
    >
      {/* =================================================================== */}
      {/* DESKTOP (md+): Luxury-Editorial Reveals + Parallax + Gravity Apples */}
      {/* =================================================================== */}
      <div className="hidden md:block relative w-full">
        {/* --- Falling Apples Layer (desktop only, z-20 — separate from branch reveal) --- */}
        {!shouldReduceMotion && (
          <div
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute inset-0 z-20 overflow-visible select-none"
          >
            {/* Apple A (Lead, 28px) — outer div handles scroll gravity, inner handles intro + rotate */}
            <motion.div
              className="absolute will-change-transform"
              style={{
                top: "46vh",
                right: "24%",
                width: 28,
                height: 30,
                x: appleAX,
                y: appleAY,
              }}
            >
              <motion.div
                className="w-full h-full will-change-transform"
                initial={{ opacity: 0, scale: 0.72 }}
                animate={
                  showIntro
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.72 }
                }
                transition={{
                  duration: 0.95,
                  delay: 2.65,
                  ease: LUXURY_EASE,
                }}
              >
                <motion.div
                  className="w-full h-full"
                  style={{
                    rotate: appleARotate,
                    scaleY: appleAScaleY,
                    transformOrigin: "center bottom",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/img/apple.png"
                    alt=""
                    className={`block w-full h-full object-contain ${APPLE_FILTER}`}
                  />
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Apple B (Trailing, 25px) — outer div handles scroll gravity, inner handles intro + rotate */}
            <motion.div
              className="absolute will-change-transform"
              style={{
                top: "55vh",
                right: "21.5%",
                width: 25,
                height: 27,
                x: appleBX,
                y: appleBY,
              }}
            >
              <motion.div
                className="w-full h-full will-change-transform"
                initial={{ opacity: 0, scale: 0.72 }}
                animate={
                  showIntro
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.72 }
                }
                transition={{
                  duration: 0.95,
                  delay: 2.82,
                  ease: LUXURY_EASE,
                }}
              >
                <motion.div
                  className="w-full h-full"
                  style={{
                    rotate: appleBRotate,
                    transformOrigin: "center bottom",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/img/apple.png"
                    alt=""
                    className={`block w-full h-full object-contain ${APPLE_FILTER}`}
                  />
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        )}

        {/* --- SECTION 1: ORCHARD STORY --- */}
        <div
          ref={storyStageRef}
          className="relative w-full h-[112vh] min-h-[820px]"
        >
          {/* Left Blossom Tree: outer parallax → organic branch-by-branch mask → calm inner sway */}
          <motion.div
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute bottom-0 left-0 z-0 select-none will-change-transform"
            style={{
              width: "30vw",
              maxWidth: 460,
              minWidth: 260,
              aspectRatio: "1752 / 2336",
              y: shouldReduceMotion ? 0 : leftTreeY,
            }}
          >
            <div
              className={
                shouldReduceMotion
                  ? "relative w-full h-full"
                  : "orchard-left-sway relative w-full h-full"
              }
            >
              <svg
                viewBox="0 0 1752 2336"
                className={`block w-full h-full overflow-visible ${BOTANICAL_FILTER}`}
                aria-hidden="true"
              >
                {!shouldReduceMotion && (
                  <defs>
                    <radialGradient
                      id="left-tree-feather"
                      cx="50%"
                      cy="50%"
                      r="50%"
                    >
                      <stop offset="0%" stopColor="white" stopOpacity="1" />
                      <stop offset="68%" stopColor="white" stopOpacity="0.96" />
                      <stop offset="100%" stopColor="white" stopOpacity="0" />
                    </radialGradient>
                    <mask
                      id="left-tree-grow-mask"
                      maskUnits="userSpaceOnUse"
                      x="0"
                      y="0"
                      width="1752"
                      height="2336"
                    >
                      {LEFT_TREE_GROW_NODES.map((node, idx) => (
                        <motion.circle
                          key={`lt-node-${idx}`}
                          cx={node.cx}
                          cy={node.cy}
                          fill="url(#left-tree-feather)"
                          initial={{ r: 0 }}
                          animate={showIntro ? { r: node.r } : { r: 0 }}
                          transition={{
                            duration: node.dur,
                            delay: node.delay,
                            ease: LUXURY_EASE,
                          }}
                        />
                      ))}
                    </mask>
                  </defs>
                )}
                <image
                  href="/img/tree-left.webp"
                  width="1752"
                  height="2336"
                  preserveAspectRatio="xMidYMax meet"
                  mask={
                    shouldReduceMotion ? undefined : "url(#left-tree-grow-mask)"
                  }
                />
              </svg>
            </div>
          </motion.div>

          {/* Right Arching Branch: outer counter-drift → organic branch-by-branch mask → offset sway */}
          <motion.div
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute top-[8%] right-0 z-0 select-none will-change-transform"
            style={{
              width: "38vw",
              maxWidth: 600,
              minWidth: 330,
              aspectRatio: "2336 / 1752",
              x: shouldReduceMotion ? 0 : rightBranchX,
              y: shouldReduceMotion ? 0 : rightBranchY,
            }}
          >
            <div
              className={
                shouldReduceMotion
                  ? "relative w-full h-full"
                  : "orchard-branch-sway relative w-full h-full"
              }
            >
              <svg
                viewBox="0 0 2336 1752"
                className={`block w-full h-full overflow-visible ${BOTANICAL_FILTER}`}
                aria-hidden="true"
              >
                {!shouldReduceMotion && (
                  <defs>
                    <radialGradient
                      id="right-branch-feather"
                      cx="50%"
                      cy="50%"
                      r="50%"
                    >
                      <stop offset="0%" stopColor="white" stopOpacity="1" />
                      <stop offset="68%" stopColor="white" stopOpacity="0.96" />
                      <stop offset="100%" stopColor="white" stopOpacity="0" />
                    </radialGradient>
                    <mask
                      id="right-branch-grow-mask"
                      maskUnits="userSpaceOnUse"
                      x="0"
                      y="0"
                      width="2336"
                      height="1752"
                    >
                      {RIGHT_BRANCH_GROW_NODES.map((node, idx) => (
                        <motion.circle
                          key={`rb-node-${idx}`}
                          cx={node.cx}
                          cy={node.cy}
                          fill="url(#right-branch-feather)"
                          initial={{ r: 0 }}
                          animate={showIntro ? { r: node.r } : { r: 0 }}
                          transition={{
                            duration: node.dur,
                            delay: node.delay,
                            ease: LUXURY_EASE,
                          }}
                        />
                      ))}
                    </mask>
                  </defs>
                )}
                <image
                  href="/img/branch-right.webp"
                  width="2336"
                  height="1752"
                  preserveAspectRatio="xMaxYMin meet"
                  mask={
                    shouldReduceMotion
                      ? undefined
                      : "url(#right-branch-grow-mask)"
                  }
                />
              </svg>

              {/* 4 branch apples blooming gently AFTER the branch finishes unfurling */}
              {BRANCH_STATIC_APPLES.map((apple, idx) => (
                <motion.div
                  key={`branch-apple-${idx}`}
                  className="absolute"
                  style={{
                    left: apple.left,
                    top: apple.top,
                    width: apple.size,
                    height: Math.round(apple.size * 1.06),
                    marginLeft: -apple.size / 2,
                    marginTop: -Math.round(apple.size * 1.06) / 2,
                    rotate: apple.rot,
                  }}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 0, scale: 0.78 }
                  }
                  animate={
                    showIntro
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 0, scale: 0.78 }
                  }
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.9,
                    delay: shouldReduceMotion ? 0 : apple.delay,
                    ease: LUXURY_EASE,
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/img/apple.png"
                    alt=""
                    className={`block w-full h-full object-contain ${APPLE_FILTER}`}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Center Editorial Story Copy — masked reveals + marker highlight sweep */}
          <div className="relative z-10 h-full">
            <div className="absolute top-[28%] left-1/2 -translate-x-1/2 w-[min(400px,30vw)] text-[13.5px] lg:text-[14px] font-normal text-[#33312D] leading-[1.6] text-left hyphens-none">
              <div className="overflow-hidden">
                <motion.p {...maskedParagraphProps(0.1)}>
                  <span className="relative inline py-0.5 box-decoration-clone">
                    <motion.span
                      aria-hidden="true"
                      className="absolute -inset-y-0.5 -left-1.5 -right-1.5 bg-[#CAD2BA] origin-left -z-10 will-change-transform"
                      initial={
                        shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }
                      }
                      animate={showIntro ? { scaleX: 1 } : { scaleX: 0 }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 1.2,
                        delay: shouldReduceMotion ? 0 : 0.35,
                        ease: LUXURY_EASE,
                      }}
                    />
                    <strong className="font-bold text-[#1F1E1B]">
                      Orchard Oasis
                    </strong>{" "}
                    is a quiet stone homestay tucked on a
                  </span>{" "}
                  forested ridge in Mukteshwar, shaped around the slow rhythm of
                  the Kumaon hills.
                </motion.p>
              </div>

              <div className="overflow-hidden mt-4">
                <motion.p {...maskedParagraphProps(0.45)}>
                  Days begin early here, mist drifting across the valley, kettle
                  tea on the veranda, and sunlight filtering through apple, plum,
                  and peach trees just outside the door. Nothing asks you to
                  hurry; the house is built for unhurried reading, long hillside
                  walks, and afternoons spent listening to the wind in the pines.
                </motion.p>
              </div>

              <div className="overflow-hidden mt-4">
                <motion.p {...maskedParagraphProps(0.8)}>
                  By dusk, garden lamps flicker along the stone walls and dinner
                  arrives warm from the kitchen. Whether you stay for a weekend
                  or a week, it feels less like a hotel and more like a calm
                  mountain home you were already invited into.
                </motion.p>
              </div>
            </div>
          </div>
        </div>

        {/* --- SECTION 2: HOME-COOKED MEALS (seamless, zero divider) --- */}
        <div className="relative w-full h-[90vh] min-h-[600px]">
          {/* Left-aligned text block around 28% from left edge */}
          <motion.div
            className="relative z-10 pt-[28vh] pl-[28%]"
            style={
              shouldReduceMotion
                ? undefined
                : { opacity: mealTextOpacity, y: mealTextY }
            }
          >
            <div className="max-w-[270px] md:max-w-[290px] text-left hyphens-none">
              <h3 className="bg-[#CAD2BA] px-2 py-1 text-[13px] font-semibold text-[#1F1E1B] mb-2.5 w-full block">
                Home-Cooked Meals
              </h3>
              <p className="text-[13px] md:text-[13.5px] font-normal text-[#33312D] leading-[1.6]">
                Meals are cooked fresh in the house kitchen—simple Kumaoni
                dishes, warm rotis straight off the tawa, seasonal vegetables,
                and homemade jams from the orchard. Breakfast arrives on the
                veranda with hot kettle tea, and dinner is ready before the
                hills go quiet.
              </p>
            </div>
          </motion.div>

          {/* Right side: Ceramic plate directly beneath the falling apples' landing zone */}
          <div className="pointer-events-none absolute top-[24vh] right-[10%] lg:right-[12%] w-[280px] lg:w-[330px] xl:w-[370px] aspect-[840/558] z-10 select-none">
            <motion.div
              className="relative w-full h-full flex items-center justify-center will-change-transform"
              style={
                shouldReduceMotion
                  ? undefined
                  : {
                      opacity: plateOpacity,
                      scale: plateScale,
                      rotate: plateRotate,
                      y: plateY,
                    }
              }
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/meal-plate.png"
                alt="Handmade speckled stoneware plate awaiting fresh orchard apples"
                className="relative block w-full h-full object-contain"
              />
            </motion.div>
          </div>

          {/* Static resting apples for prefers-reduced-motion */}
          {shouldReduceMotion && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20"
            >
              <div
                className="absolute"
                style={{
                  top: "34vh",
                  right: "calc(24% + 12px)",
                  width: 28,
                  height: 30,
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/img/apple.png"
                  alt=""
                  className={`relative block w-full h-full object-contain ${APPLE_FILTER}`}
                  style={{ transform: "rotate(-10deg)" }}
                />
              </div>
              <div
                className="absolute"
                style={{
                  top: "39vh",
                  right: "calc(21.5% - 18px)",
                  width: 25,
                  height: 27,
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/img/apple.png"
                  alt=""
                  className={`relative block w-full h-full object-contain ${APPLE_FILTER}`}
                  style={{ transform: "rotate(16deg)" }}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* =================================================================== */}
      {/* MOBILE (< md): Clean, Airy, Luxury Editorial Stack                  */}
      {/* =================================================================== */}
      <div className="md:hidden px-8 pt-20 pb-20 text-left hyphens-none">
        {/* Whisper-thin hairline rule drawing in before the story begins */}
        <motion.div
          aria-hidden="true"
          className="h-[1px] w-12 bg-[#3E4834]/35 origin-left mb-8 will-change-transform"
          initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.9, ease: LUXURY_EASE }}
        />

        {/* Orchard Story mobile copy */}
        <div className="max-w-[36ch] font-editorial text-[14.5px] font-normal text-[#282622] leading-[1.82] space-y-5">
          <div>
            <motion.p {...mobileRevealProps(0.08)}>
              <motion.strong
                className="font-medium text-[#1A1916] px-1 py-[1px] -ml-1 rounded-[1px] box-decoration-clone"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(202, 210, 186, 0.92), rgba(202, 210, 186, 0.92))",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "0% 60%",
                }}
                initial={
                  shouldReduceMotion
                    ? { backgroundSize: "100% 88%" }
                    : { backgroundSize: "0% 88%" }
                }
                whileInView={{ backgroundSize: "100% 88%" }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 1.0,
                  delay: shouldReduceMotion ? 0 : 0.38,
                  ease: LUXURY_EASE,
                }}
              >
                Orchard Oasis
              </motion.strong>{" "}
              is a quiet stone homestay tucked on a forested ridge in
              Mukteshwar, shaped around the slow rhythm of the Kumaon hills.
            </motion.p>
          </div>
          <div>
            <motion.p {...mobileRevealProps(0.2)}>
              Days begin early here, mist drifting across the valley, kettle tea
              on the veranda, and sunlight filtering through apple, plum, and
              peach trees just outside the door. Nothing asks you to hurry; the
              house is built for unhurried reading, long hillside walks, and
              afternoons spent listening to the wind in the pines.
            </motion.p>
          </div>
          <div>
            <motion.p {...mobileRevealProps(0.32)}>
              By dusk, garden lamps flicker along the stone walls and dinner
              arrives warm from the kitchen. Whether you stay for a weekend or a
              week, it feels less like a hotel and more like a calm mountain
              home you were already invited into.
            </motion.p>
          </div>
        </div>

        {/* Drawing hairline divider between Orchard Story & Home-Cooked Meals */}
        <motion.div
          aria-hidden="true"
          className="mt-12 mb-10 h-[1px] w-full bg-[#3E4834]/15 origin-left will-change-transform"
          initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 1.0, ease: LUXURY_EASE }}
        />

        {/* Home-Cooked Meals mobile block */}
        <div>
          <motion.div className="max-w-[36ch]" {...mobileRevealProps(0.1)}>
            <h3 className="relative isolate block w-full px-2.5 py-1.5 font-editorial text-[19px] font-medium tracking-[-0.01em] text-[#1F1E1B] mb-3 overflow-hidden">
              <motion.span
                aria-hidden="true"
                className="absolute inset-0 bg-[#CAD2BA] origin-left -z-10 will-change-transform"
                initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.85,
                  delay: shouldReduceMotion ? 0 : 0.22,
                  ease: LUXURY_EASE,
                }}
              />
              Home-Cooked Meals
            </h3>
            <p className="font-editorial text-[14.5px] font-normal text-[#33312D] leading-[1.76]">
              Meals are cooked fresh in the house kitchen, simple Kumaoni dishes,
              warm rotis straight off the tawa, seasonal vegetables, and
              homemade jams from the orchard. Breakfast arrives on the veranda
              with hot kettle tea, and dinner is ready before the hills go
              quiet.
            </p>
          </motion.div>

          {/* Centered plate with two resting apples fading/scaling in once */}
          <motion.div
            className="relative w-[260px] aspect-[840/558] mx-auto mt-8 pb-2 flex items-center justify-center"
            initial={
              shouldReduceMotion
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.94 }
            }
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.75, ease: LUXURY_EASE }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/img/meal-plate.png"
              alt="Handmade speckled stoneware plate with resting orchard apples"
              className="relative block w-full h-full object-contain z-10"
            />
            <motion.div
              className="absolute top-[33%] left-[42%] w-[28px] h-[30px] z-20"
              initial={
                shouldReduceMotion
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.6 }
              }
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.55, delay: 0.16, ease: LUXURY_EASE }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/apple.png"
                alt=""
                className={`relative block w-full h-full object-contain ${APPLE_FILTER}`}
                style={{ transform: "rotate(-10deg)" }}
              />
            </motion.div>
            <motion.div
              className="absolute top-[43%] left-[55%] w-[24px] h-[26px] z-20"
              initial={
                shouldReduceMotion
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.6 }
              }
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.55, delay: 0.28, ease: LUXURY_EASE }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/apple.png"
                alt=""
                className={`relative block w-full h-full object-contain ${APPLE_FILTER}`}
                style={{ transform: "rotate(15deg)" }}
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
