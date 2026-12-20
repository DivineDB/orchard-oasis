"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
} from "framer-motion";

const SPRING_CONFIG = { stiffness: 180, damping: 18 };
export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function TiltCard({
  children,
  className = "",
  max = 8,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, SPRING_CONFIG);
  const rotateY = useSpring(ry, SPRING_CONFIG);

  return (
    <motion.div
      className={className}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
        transformStyle: "preserve-3d",
      }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const rect = e.currentTarget.getBoundingClientRect();
        ry.set(((e.clientX - rect.left) / rect.width - 0.5) * 2 * max);
        rx.set(-((e.clientY - rect.top) / rect.height - 0.5) * 2 * max);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40, rotateX: 16 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 1100, transformOrigin: "50% 100%" }}
    >
      {children}
    </motion.div>
  );
}

export function WordReveal({
  segments,
  className = "",
}: {
  segments: { text: string; className?: string }[];
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const words = segments.flatMap((seg) =>
    seg.text.split(" ").map((word) => ({
      word,
      className: seg.className ?? "",
    }))
  );

  return (
    <span
      ref={ref}
      className={`inline-flex flex-wrap justify-center ${className}`}
    >
      {words.map((item, idx) => (
        <motion.span
          key={`${item.word}-${idx}`}
          className={`inline-block mr-[0.22em] ${item.className}`}
          initial={{ y: 20, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : undefined}
          transition={{
            duration: 0.8,
            delay: idx * 0.06,
            ease: EASE_OUT_EXPO,
          }}
        >
          {item.word}
        </motion.span>
      ))}
    </span>
  );
}

