"use client";

import {
  motion,
  MotionConfig,
  useInView,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef, type MouseEvent, type ReactNode } from "react";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function ExplorePageShell({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/**
 * Smooth anchor navigation for Explore page sections using Lenis when active.
 */
export function ExploreSectionNav() {
  const handleJump = (e: MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (!target) return;

    const lenis = window.__lenis;
    if (lenis) {
      lenis.scrollTo(target, {
        offset: -68,
        duration: 1.25,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      const top =
        target.getBoundingClientRect().top + window.scrollY - 68;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <nav
      aria-label="Explore sections"
      className="flex items-center gap-5 text-[11px] font-mono uppercase tracking-[0.12em] text-[#6d6a63]"
    >
      <a
        href="#on-property"
        onClick={(e) => handleJump(e, "on-property")}
        className="border-b border-transparent hover:border-wire-ink hover:text-wire-ink transition-colors pb-0.5 cursor-pointer"
      >
        On Property
      </a>
      <span className="text-wire-border" aria-hidden="true">
        /
      </span>
      <a
        href="#nearby-spots"
        onClick={(e) => handleJump(e, "nearby-spots")}
        className="border-b border-transparent hover:border-wire-ink hover:text-wire-ink transition-colors pb-0.5 cursor-pointer"
      >
        Nearby Spots
      </a>
    </nav>
  );
}

/**
 * Masked editorial line reveal used for hero and section headlines.
 * Observes the outer non-transformed wrapper so transformed text never gets stuck hidden.
 */
export function RevealLine({
  children,
  delay = 0,
  immediate = false,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}) {
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(wrapperRef, {
    once: false,
    amount: "some",
  });
  const isVisible = immediate || inView;

  return (
    <span
      ref={wrapperRef}
      className={`block overflow-hidden pb-[0.08em] -mb-[0.08em] ${className}`}
    >
      <motion.span
        className="block will-change-transform"
        initial={{ y: "100%", opacity: 0 }}
        animate={isVisible ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }}
        transition={{ duration: 0.55, delay: delay * 0.6, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * Subtle weighted fade + lift for editorial prose, labels, and links.
 */
export function RevealFade({
  children,
  delay = 0,
  y = 16,
  immediate = false,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  immediate?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, {
    once: false,
    amount: "some",
  });
  const isVisible = immediate || inView;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.5, delay: delay * 0.6, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Hairline divider that draws softly from left to right.
 */
export function HairlineRule({
  delay = 0.05,
  className = "",
}: {
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, {
    once: false,
    amount: "some",
  });

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      className={`h-px w-full bg-wire-border/80 origin-left ${className}`}
      initial={{ scaleX: 0, opacity: 0.4 }}
      animate={
        inView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0.4 }
      }
      transition={{ duration: 0.6, delay: delay * 0.6, ease: EDITORIAL_EASE }}
    />
  );
}

/**
 * Quiet architectural image reveal: subtle vertical mask + gentle scale settle.
 * Zero hover effects.
 */
export function EditorialImageReveal({
  children,
  delay = 0,
  immediate = false,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, {
    once: false,
    amount: "some",
  });
  const isVisible = immediate || inView;

  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      initial={{ clipPath: "inset(6% 0% 0% 0%)", opacity: 0 }}
      animate={
        isVisible
          ? { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }
          : { clipPath: "inset(6% 0% 0% 0%)", opacity: 0 }
      }
      transition={{ duration: 0.68, delay: delay * 0.6, ease: EDITORIAL_EASE }}
    >
      <motion.div
        className="relative w-full h-full will-change-transform"
        initial={{ scale: 1.05 }}
        animate={isVisible ? { scale: 1 } : { scale: 1.05 }}
        transition={{ duration: 0.82, delay: delay * 0.6, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/**
 * Scroll-linked vertical parallax frame for hero and closing editorial photography.
 * Pairs naturally with global Lenis smooth scrolling. Zero hover effects.
 */
export function ParallaxImageFrame({
  children,
  delay = 0.24,
  immediate = false,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const inView = useInView(frameRef, {
    once: false,
    amount: "some",
  });
  const isVisible = immediate || inView;

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-3.5%", "3.5%"]);

  return (
    <motion.div
      ref={frameRef}
      className={`relative overflow-hidden ${className}`}
      initial={{ clipPath: "inset(6% 0% 0% 0%)", opacity: 0 }}
      animate={
        isVisible
          ? { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }
          : { clipPath: "inset(6% 0% 0% 0%)", opacity: 0 }
      }
      transition={{ duration: 0.72, delay: delay * 0.6, ease: EDITORIAL_EASE }}
    >
      <motion.div
        style={{ y }}
        initial={{ scale: 1.11 }}
        animate={isVisible ? { scale: 1.08 } : { scale: 1.11 }}
        transition={{ duration: 0.9, delay: delay * 0.6, ease: EDITORIAL_EASE }}
        className="relative w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
