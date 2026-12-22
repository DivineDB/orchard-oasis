"use client";

import { useRef, type CSSProperties } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

interface OverlayFruit {
  left: string;
  top: string;
  size: number;
  fill: "#C86D51" | "#D98C6A" | "#B55A42";
  bobDur: string;
  bobDelay: string;
}

const LEAF_PATH = "M 0 0 C 4.8 -4.0, 12.6 -3.3, 17.4 0 C 12.6 3.3, 4.8 4.0, 0 0 Z";

// 14 hand-drawn illustrative fruits mapped directly inside the sage-green
// canopy clouds of public/img/tree1.png (transparent, cropped 315x417).
const TREE_FRUITS: OverlayFruit[] = [
  // Top crown cloud
  { left: "44%", top: "10%", size: 17, fill: "#C86D51", bobDur: "4.6s", bobDelay: "-0.4s" },
  { left: "58%", top: "13%", size: 15, fill: "#D98C6A", bobDur: "5.4s", bobDelay: "-1.9s" },
  { left: "38%", top: "19%", size: 16, fill: "#B55A42", bobDur: "4.2s", bobDelay: "-2.7s" },
  { left: "52%", top: "22%", size: 14, fill: "#C86D51", bobDur: "5.8s", bobDelay: "-0.9s" },
  // Upper-left cloud
  { left: "16%", top: "32%", size: 16, fill: "#D98C6A", bobDur: "4.9s", bobDelay: "-3.1s" },
  { left: "31%", top: "35%", size: 17, fill: "#C86D51", bobDur: "5.2s", bobDelay: "-1.2s" },
  { left: "22%", top: "41%", size: 14, fill: "#B55A42", bobDur: "4.4s", bobDelay: "-2.3s" },
  // Far-left lower cloud
  { left: "18%", top: "51%", size: 15, fill: "#C86D51", bobDur: "5.6s", bobDelay: "-0.7s" },
  { left: "29%", top: "59%", size: 14, fill: "#D98C6A", bobDur: "4.8s", bobDelay: "-3.5s" },
  // Upper-right cloud
  { left: "73%", top: "31%", size: 17, fill: "#C86D51", bobDur: "5.1s", bobDelay: "-1.6s" },
  { left: "86%", top: "36%", size: 15, fill: "#D98C6A", bobDur: "4.3s", bobDelay: "-2.8s" },
  { left: "67%", top: "40%", size: 15, fill: "#B55A42", bobDur: "5.9s", bobDelay: "-0.2s" },
  // Lower-right cloud
  { left: "64%", top: "51%", size: 17, fill: "#D98C6A", bobDur: "4.7s", bobDelay: "-2.1s" },
  { left: "77%", top: "56%", size: 15, fill: "#C86D51", bobDur: "5.5s", bobDelay: "-1.1s" },
];

// 6 subtle falling muted sage leaves floating in front of both tree and photo
const FALLING_LEAVES = [
  { left: "68%", top: "12%", size: 16, color: "#9AA972", opacity: 0.78, dur: "10.2s", delay: "-1.6s", driftX: "-360px" },
  { left: "58%", top: "5%", size: 14, color: "#80905F", opacity: 0.7, dur: "12.4s", delay: "-5.1s", driftX: "-400px" },
  { left: "78%", top: "10%", size: 13, color: "#B2BF8E", opacity: 0.74, dur: "13.6s", delay: "-8.3s", driftX: "-340px" },
  { left: "50%", top: "3%", size: 15, color: "#97A575", opacity: 0.66, dur: "9.4s", delay: "-3.0s", driftX: "-310px" },
  { left: "64%", top: "18%", size: 12, color: "#859462", opacity: 0.68, dur: "11.5s", delay: "-6.8s", driftX: "-370px" },
  { left: "44%", top: "7%", size: 13, color: "#B2BF8E", opacity: 0.7, dur: "13.1s", delay: "-10.2s", driftX: "-290px" },
];

/**
 * Full-section foreground overlay (z-30) so drifting/falling leaves pass
 * cleanly IN FRONT of both the tree and the left dusk photo.
 */
export function FallingOrchardLeaves() {
  const shouldReduceMotion = Boolean(useReducedMotion());
  if (shouldReduceMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none hidden md:block absolute inset-0 z-30 overflow-hidden select-none"
    >
      {FALLING_LEAVES.map((leaf, i) => (
        <svg
          key={`fall-${i}`}
          viewBox="0 0 20 10"
          width={leaf.size}
          height={leaf.size * 0.5}
          className="orchard-falling-leaf absolute"
          style={
            {
              left: leaf.left,
              top: leaf.top,
              "--fall-dur": leaf.dur,
              "--fall-delay": leaf.delay,
              "--drift-x": leaf.driftX,
              "--leaf-opacity": leaf.opacity,
            } as CSSProperties
          }
        >
          <path d={LEAF_PATH} fill={leaf.color} transform="translate(1 5)" />
        </svg>
      ))}
    </div>
  );
}

/**
 * Hand-drawn illustrative fruit matching tree1.png's cream squiggle highlights,
 * flat terracotta/peach fills, and dark brown stem — no glossy gradients.
 */
function IllustrativeFruit({
  fruit,
  reduceMotion,
}: {
  fruit: OverlayFruit;
  reduceMotion: boolean;
}) {
  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2"
      style={{
        left: fruit.left,
        top: fruit.top,
        width: fruit.size,
        height: fruit.size * 1.15,
      }}
    >
      <svg
        viewBox="0 0 24 28"
        className={reduceMotion ? "w-full h-full" : "orchard-fruit-bob w-full h-full"}
        style={
          reduceMotion
            ? undefined
            : ({
                "--bob-dur": fruit.bobDur,
                "--bob-delay": fruit.bobDelay,
              } as CSSProperties)
        }
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Tiny dark brown stem */}
        <path
          d="M12 2.2 Q13.5 5 12 8.2"
          stroke="#5C4430"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        {/* Soft matte fruit body with gentle top cleft */}
        <path
          d="M12 8.4 C16.2 6.4, 21.4 10.6, 21 16.4 C20.6 22, 16.4 25.4, 12 24.6 C7.6 25.4, 3.4 22, 3 16.4 C2.6 10.6, 7.8 6.4, 12 8.4 Z"
          fill={fruit.fill}
        />
        {/* Delicate cream arc highlight echoing the white squiggles on the leaves */}
        <path
          d="M7.8 14.8 Q8.8 11.4 11.6 11.2"
          stroke="#FAF7F2"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.72"
        />
      </svg>
    </div>
  );
}

/**
 * Hand-drawn orchard tree (/img/tree1.png — transparent extraction of
 * public/img/tree1.jfif preserving white leaf squiggles) with:
 * - Outer bottom-to-top scroll reveal (useScroll + useSpring driving clipPath)
 * - Inner gentle wind sway (-0.8deg to +0.8deg, 8s ease-in-out infinite)
 * - Matching illustrative fruits layered inside the swaying wrapper
 *   (revealing gently right after the tree from progress 0.65 → 1.0)
 */
export function OrchardScrollReveal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());

  const { scrollYProgress: desktopRaw } = useScroll({
    target: containerRef,
    offset: ["start 85%", "center 40%"],
  });
  const desktopSmooth = useSpring(desktopRaw, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  const { scrollYProgress: mobileRaw } = useScroll({
    target: containerRef,
    offset: ["start 90%", "end 70%"],
  });
  const mobileSmooth = useSpring(mobileRaw, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  // Tree scroll reveal: bottom-anchored clipPath wipe
  const desktopClip = useTransform(
    desktopSmooth,
    [0, 0.78],
    ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"]
  );
  // Fruits gently scale/fade in right after tree finishes revealing (0.65 → 1.0)
  const desktopFruitScale = useTransform(desktopSmooth, [0.65, 1], [0, 1]);
  const desktopFruitOpacity = useTransform(desktopSmooth, [0.65, 1], [0, 1]);

  const mobileClip = useTransform(
    mobileSmooth,
    [0, 0.78],
    ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"]
  );
  const mobileFruitOpacity = useTransform(mobileSmooth, [0.65, 1], [0, 1]);

  const treeContent = (
    <div className={shouldReduceMotion ? "relative w-full" : "orchard-tree-sway relative w-full"}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/img/tree1.png"
        alt=""
        className="block w-full h-auto select-none"
      />
    </div>
  );

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* Desktop: clean placement on the right side of the story text */}
      <motion.div
        className="hidden md:block absolute bottom-4 right-0 lg:right-[2%] xl:right-[4%] w-[320px] lg:w-[390px] xl:w-[440px]"
        style={shouldReduceMotion ? undefined : { clipPath: desktopClip }}
      >
        <div className={shouldReduceMotion ? "relative w-full" : "orchard-tree-sway relative w-full"}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/tree1.png"
            alt=""
            className="block w-full h-auto select-none"
          />

          {/* Matching illustrative fruits swaying with the tree */}
          <motion.div
            className="absolute inset-0"
            style={
              shouldReduceMotion
                ? undefined
                : {
                    opacity: desktopFruitOpacity,
                    scale: desktopFruitScale,
                    transformOrigin: "50% 35%",
                  }
            }
          >
            {TREE_FRUITS.map((fruit, idx) => (
              <IllustrativeFruit
                key={`d-fruit-${idx}`}
                fruit={fruit}
                reduceMotion={shouldReduceMotion}
              />
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Mobile (< md): scaled cleanly at bottom-right with zero overflow */}
      <motion.div
        className="md:hidden absolute bottom-2 right-0 w-[195px] opacity-30"
        style={shouldReduceMotion ? undefined : { clipPath: mobileClip }}
      >
        {treeContent}
        <motion.div
          className="absolute inset-0"
          style={shouldReduceMotion ? undefined : { opacity: mobileFruitOpacity }}
        >
          {TREE_FRUITS.map((fruit, idx) => (
            <IllustrativeFruit
              key={`m-fruit-${idx}`}
              fruit={{ ...fruit, size: Math.round(fruit.size * 0.58) }}
              reduceMotion={shouldReduceMotion}
            />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
