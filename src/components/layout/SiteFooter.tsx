"use client";

import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  type MotionValue,
} from "framer-motion";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type TouchEvent as ReactTouchEvent,
} from "react";

const WHATSAPP_RESERVE_URL =
  "https://wa.me/917454806930?text=Hi%20Orchard%20Oasis%2C%20I%27d%20love%20to%20reserve%20a%20stay%20in%20Mukteshwar.";

const EXPLORE_LINKS: readonly { href: string; label: string; external?: boolean }[] = [
  { href: "/stay", label: "The Homestay" },
  { href: "/about", label: "Orchard & Kitchen" },
  { href: "/Our%20Kitchen%20Menu.pdf", label: "Our Food Menu", external: true },
  { href: "/explore", label: "Experiences" },
  { href: "/explore#nearby-spots", label: "Local Trails" },
  { href: "/inquire#getting-here", label: "Getting Here" },
  { href: "/inquire", label: "Rates & Booking" },
  { href: "https://wa.me/917454806930", label: "WhatsApp", external: true },
];

/**
 * Exact normalized positions measured from public/img/footer.png (3730×1088).
 */
const SOLAR_LIGHTS = [
  { id: "solar-1", left: "9.34%", top: "53.58%", delay: "0s" },
  { id: "solar-2", left: "24.19%", top: "53.58%", delay: "1.1s" },
  { id: "solar-3", left: "58.03%", top: "53.52%", delay: "2.2s" },
  { id: "solar-4", left: "88.95%", top: "53.55%", delay: "0.7s" },
] as const;

interface LiveFlowerPatch {
  id: string;
  src: string;
  left: string;
  top: string;
  width: string;
  height: string;
  swayDeg: number;
  swayDuration: number;
  swayDelay: number;
}

/**
 * 13 feathered high-res watercolor patches cut DIRECTLY from public/img/footer.png
 * and placed right over their own exact painted coordinates so the moving flowers
 * are 100% identical to the illustration.
 */
const LIVE_FLOWERS: readonly LiveFlowerPatch[] = [
  { id: "rose-left-1", src: "/img/footer-sprites/rose-left-1.png", left: "4.40%", top: "65.20%", width: "4.40%", height: "12.30%", swayDeg: 3.2, swayDuration: 5.6, swayDelay: 0.0 },
  { id: "rose-left-2", src: "/img/footer-sprites/rose-left-2.png", left: "6.80%", top: "71.50%", width: "5.00%", height: "12.50%", swayDeg: 2.8, swayDuration: 6.1, swayDelay: 0.9 },
  { id: "marigold-left", src: "/img/footer-sprites/marigold-left.png", left: "9.80%", top: "80.50%", width: "4.70%", height: "10.00%", swayDeg: 3.4, swayDuration: 4.9, swayDelay: 0.4 },
  { id: "daisy-left-1", src: "/img/footer-sprites/daisy-left-1.png", left: "13.20%", top: "74.50%", width: "6.00%", height: "13.00%", swayDeg: 3.0, swayDuration: 5.2, swayDelay: 1.3 },
  { id: "rose-blush", src: "/img/footer-sprites/rose-blush.png", left: "19.60%", top: "67.20%", width: "5.60%", height: "13.30%", swayDeg: 2.7, swayDuration: 5.9, swayDelay: 0.6 },
  { id: "pink-cluster-l", src: "/img/footer-sprites/pink-cluster-l.png", left: "22.80%", top: "81.80%", width: "4.00%", height: "9.20%", swayDeg: 3.2, swayDuration: 4.8, swayDelay: 1.7 },
  { id: "daisy-right-1", src: "/img/footer-sprites/daisy-right-1.png", left: "53.00%", top: "79.00%", width: "5.00%", height: "10.50%", swayDeg: 3.0, swayDuration: 5.1, swayDelay: 1.1 },
  { id: "rose-right-1", src: "/img/footer-sprites/rose-right-1.png", left: "55.50%", top: "68.50%", width: "5.50%", height: "12.50%", swayDeg: 2.8, swayDuration: 5.8, swayDelay: 0.2 },
  { id: "rose-right-2", src: "/img/footer-sprites/rose-right-2.png", left: "68.20%", top: "70.80%", width: "5.00%", height: "12.70%", swayDeg: 3.1, swayDuration: 5.5, swayDelay: 1.5 },
  { id: "daisy-right-2", src: "/img/footer-sprites/daisy-right-2.png", left: "73.00%", top: "75.50%", width: "5.50%", height: "12.50%", swayDeg: 3.3, swayDuration: 5.0, swayDelay: 0.5 },
  { id: "yellow-right", src: "/img/footer-sprites/yellow-right.png", left: "77.00%", top: "70.50%", width: "5.20%", height: "13.00%", swayDeg: 3.0, swayDuration: 5.4, swayDelay: 1.2 },
  { id: "allium-right", src: "/img/footer-sprites/allium-right.png", left: "83.20%", top: "72.00%", width: "4.60%", height: "12.00%", swayDeg: 2.9, swayDuration: 6.0, swayDelay: 0.8 },
  { id: "rose-right-3", src: "/img/footer-sprites/rose-right-3.png", left: "87.20%", top: "67.00%", width: "6.30%", height: "14.50%", swayDeg: 2.6, swayDuration: 6.2, swayDelay: 1.6 },
];

const FOOTER_EASE = [0.22, 1, 0.36, 1] as const;
const SPRING_CONFIG = { stiffness: 140, damping: 14, mass: 0.6 };
const PROXIMITY_RADIUS = 90;
const MAX_PARTICLES = 12;

const BURST_LEAF_SRCS = [
  "/img/footer-sprites/flying-ivy.png",
  "/img/footer-sprites/flying-olive.png",
] as const;

/**
 * Normalized hit zones matching the actual painted vines and flowerbeds in footer.png.
 * Clicking anywhere outside these zones (bricks, sky, gate, curb) won't spawn leaves.
 */
function isOnVinesOrFlowers(nx: number, ny: number): boolean {
  // Top ivy vines
  const onLeftVines = nx >= 0.02 && nx <= 0.32 && ny >= 0.31 && ny <= 0.52;
  const onPillarVines = nx >= 0.43 && nx <= 0.52 && ny >= 0.34 && ny <= 0.62;
  const onRightVines = nx >= 0.56 && nx <= 0.98 && ny >= 0.31 && ny <= 0.52;
  // Bottom flowerbeds
  const onLeftFlowers = nx >= 0.0 && nx <= 0.32 && ny >= 0.62 && ny <= 0.92;
  const onRightFlowers = nx >= 0.48 && nx <= 0.99 && ny >= 0.64 && ny <= 0.92;
  return onLeftVines || onPillarVines || onRightVines || onLeftFlowers || onRightFlowers;
}

interface BurstLeaf {
  id: number;
  src: string;
  x: number;
  y: number;
  dx: number;
  peakY: number;
  endY: number;
  rotate: number;
  size: number;
  duration: number;
}

interface LiveFlowerProps {
  patch: LiveFlowerPatch;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  canvasRef: React.RefObject<HTMLDivElement | null>;
  disabled: boolean;
}

function LiveFlower({
  patch,
  pointerX,
  pointerY,
  canvasRef,
  disabled,
}: LiveFlowerProps) {
  const elRef = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawRotate = useMotionValue(0);

  const springX = useSpring(rawX, SPRING_CONFIG);
  const springY = useSpring(rawY, SPRING_CONFIG);
  const springRotate = useSpring(rawRotate, SPRING_CONFIG);

  const updateFromPointer = useCallback(() => {
    if (disabled || !elRef.current || !canvasRef.current) return;

    const px = pointerX.get();
    const py = pointerY.get();
    if (px < -1000 || py < -1000) {
      rawX.set(0);
      rawY.set(0);
      rawRotate.set(0);
      return;
    }

    const canvasRect = canvasRef.current.getBoundingClientRect();
    const elRect = elRef.current.getBoundingClientRect();
    const cx = elRect.left - canvasRect.left + elRect.width / 2;
    const cy = elRect.top - canvasRect.top + elRect.height / 2;

    const dx = cx - px;
    const dy = cy - py;
    const dist = Math.hypot(dx, dy);

    if (dist < PROXIMITY_RADIUS && dist > 0.5) {
      const strength = 1 - dist / PROXIMITY_RADIUS;
      const nx = dx / dist;
      const ny = dy / dist;

      rawX.set(nx * strength * 7);
      rawY.set(ny * strength * 3.5);
      rawRotate.set(nx * strength * 10);
    } else {
      rawX.set(0);
      rawY.set(0);
      rawRotate.set(0);
    }
  }, [disabled, canvasRef, pointerX, pointerY, rawX, rawY, rawRotate]);

  useMotionValueEvent(pointerX, "change", updateFromPointer);
  useMotionValueEvent(pointerY, "change", updateFromPointer);

  return (
    <motion.div
      ref={elRef}
      aria-hidden="true"
      style={{
        left: patch.left,
        top: patch.top,
        width: patch.width,
        height: patch.height,
        transformOrigin: "50% 88%",
        x: disabled ? 0 : springX,
        y: disabled ? 0 : springY,
        rotate: disabled ? 0 : springRotate,
      }}
      className="pointer-events-none absolute z-[15] will-change-transform"
    >
      <motion.div
        style={{ transformOrigin: "50% 88%" }}
        className="w-full h-full"
        animate={
          disabled
            ? undefined
            : { rotate: [-patch.swayDeg, patch.swayDeg, -patch.swayDeg] }
        }
        transition={
          disabled
            ? undefined
            : {
                duration: patch.swayDuration,
                delay: patch.swayDelay,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={patch.src}
          alt=""
          className="block w-full h-full object-fill pointer-events-none select-none"
          draggable={false}
        />
      </motion.div>
    </motion.div>
  );
}

export function SiteFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const wallInView = useInView(footerRef, { once: false, amount: "some" });
  const prefersReducedMotion = Boolean(useReducedMotion());

  const [plaqueActive, setPlaqueActive] = useState(false);
  const [hoveredSolar, setHoveredSolar] = useState<string | null>(null);
  const [burstLeaves, setBurstLeaves] = useState<BurstLeaf[]>([]);
  const nextLeafId = useRef(0);
  const cleanupTimers = useRef<number[]>([]);

  const pointerX = useMotionValue(-9999);
  const pointerY = useMotionValue(-9999);

  useEffect(() => {
    const timers = cleanupTimers.current;
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      timers.length = 0;
    };
  }, []);

  const updatePointerCoords = useCallback(
    (clientX: number, clientY: number) => {
      if (prefersReducedMotion || !canvasRef.current) return;
      const rect = canvasRef.current.getBoundingClientRect();
      pointerX.set(clientX - rect.left);
      pointerY.set(clientY - rect.top);
    },
    [prefersReducedMotion, pointerX, pointerY]
  );

  const resetPointer = useCallback(() => {
    pointerX.set(-9999);
    pointerY.set(-9999);
  }, [pointerX, pointerY]);

  const spawnBurst = useCallback(
    (clientX: number, clientY: number) => {
      if (prefersReducedMotion || !canvasRef.current) return;
      const rect = canvasRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      const nx = x / Math.max(rect.width, 1);
      const ny = y / Math.max(rect.height, 1);
      if (!isOnVinesOrFlowers(nx, ny)) return;

      const count = 2 + Math.floor(Math.random() * 2); // minimal 2–3 delicate leaves
      const spawned: BurstLeaf[] = Array.from({ length: count }, (_, idx) => {
        const id = nextLeafId.current++;
        const spread = (idx % 2 === 0 ? -1 : 1) * (18 + Math.random() * 34);
        return {
          id,
          src: BURST_LEAF_SRCS[idx % BURST_LEAF_SRCS.length],
          x: x + (Math.random() - 0.5) * 12,
          y: y + (Math.random() - 0.5) * 8,
          dx: spread,
          peakY: -(20 + Math.random() * 22),
          endY: 16 + Math.random() * 28,
          rotate: (Math.random() - 0.5) * 170,
          size: 13 + Math.random() * 8,
          duration: 1.25 + Math.random() * 0.45,
        };
      });

      setBurstLeaves((prev) => [...prev, ...spawned].slice(-MAX_PARTICLES));

      const timerId = window.setTimeout(() => {
        const ids = new Set(spawned.map((p) => p.id));
        setBurstLeaves((prev) => prev.filter((p) => !ids.has(p.id)));
      }, 2250);
      cleanupTimers.current.push(timerId);
    },
    [prefersReducedMotion]
  );

  const handlePointerMove = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      updatePointerCoords(e.clientX, e.clientY);
    },
    [updatePointerCoords]
  );

  const handlePointerDown = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      updatePointerCoords(e.clientX, e.clientY);
      const target = e.target as HTMLElement;
      if (target.closest("a, button")) return;
      spawnBurst(e.clientX, e.clientY);
    },
    [updatePointerCoords, spawnBurst]
  );

  const handleTouchMove = useCallback(
    (e: ReactTouchEvent<HTMLDivElement>) => {
      const touch = e.touches[0];
      if (touch) updatePointerCoords(touch.clientX, touch.clientY);
    },
    [updatePointerCoords]
  );

  return (
    <footer
      ref={footerRef}
      style={{ touchAction: "pan-y" }}
      className="relative w-full bg-[#E9EBE4] pt-16 md:pt-24 pb-0 overflow-hidden border-t border-[#D5DBCB]/40 touch-pan-y"
    >
      {/* Subtle paper grain blend matching the site's warm cream aesthetic */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25 mix-blend-multiply"
        style={{
          backgroundImage: 'url("/img/natural-paper.png")',
          backgroundRepeat: "repeat",
        }}
      />

      {/* UPPER HALF — Content Zone (4-column desktop, 2-column mobile) */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        animate={wallInView ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 1.2, ease: FOOTER_EASE }}
        className="relative z-20 mx-auto w-full max-w-[1440px] px-6 sm:px-8 lg:px-12 pb-6 md:pb-8 lg:pb-10"
      >
        <div className="grid grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] md:grid-cols-4 gap-x-4 gap-y-6 md:gap-x-10 lg:gap-x-14 items-start">
          {/* Column 1 — Brand Wordmark */}
          <div className="col-span-2 md:col-span-1 md:order-1 space-y-2">
            <Link
              href="/"
              className="block font-[family-name:var(--font-cormorant)] text-[30px] md:text-[28px] lg:text-[31px] leading-[0.9] font-medium uppercase tracking-[0.07em] text-[#22281D] hover:opacity-80 transition-opacity md:-mt-[5px]"
            >
              Orchard Oasis
            </Link>
            <p className="text-[12.5px] md:text-[13px] tracking-[0.04em] text-[#555C4D]">
              Mukteshwar, Kumaon Hills
            </p>
            <div className="hidden md:block pt-2">
              <a
                href={WHATSAPP_RESERVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 font-editorial italic text-[15px] text-[#353E2C] border-b border-[#353E2C]/35 pb-0.5 hover:border-[#353E2C] transition-colors"
              >
                <span>Reserve your stay</span>
                <span
                  aria-hidden="true"
                  className="not-italic inline-block text-[13px] transition-transform duration-300 group-hover:translate-x-1"
                >
                  &rarr;
                </span>
              </a>
            </div>
          </div>

          {/* Column 4 — Story (editorial intro directly under wordmark on mobile, 4th col on desktop) */}
          <div className="col-span-2 md:col-span-1 md:order-4 -mt-1 md:mt-0 pb-6 md:pb-0 border-b border-[#3E4834]/12 md:border-b-0 space-y-4">
            <p className="font-editorial text-[15px] md:text-[15px] leading-[1.66] md:leading-[1.68] text-[#3B4135] max-w-[36ch]">
              A working mountain orchard and stone home preserved across
              generations on a forested ridge in the Kumaon hills.
            </p>
            <div className="md:hidden">
              <a
                href={WHATSAPP_RESERVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 font-editorial italic text-[15.5px] text-[#2F3727] border-b border-[#2F3727]/40 pb-0.5 hover:border-[#2F3727] transition-colors"
              >
                <span>Reserve your stay</span>
                <span
                  aria-hidden="true"
                  className="not-italic inline-block text-[13px] transition-transform duration-300 group-hover:translate-x-1"
                >
                  &rarr;
                </span>
              </a>
            </div>
          </div>

          {/* Column 2 — Explore links */}
          <nav aria-label="Footer navigation" className="col-span-1 md:order-2 pt-0">
            <ul className="space-y-2.5 text-[13px] md:text-[13.5px] tracking-[0.01em] leading-snug text-[#2E342A]/90">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.label}>
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block hover:text-[#1F241B] hover:underline underline-offset-4 decoration-[#3E4834]/35 transition-colors"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="inline-block hover:text-[#1F241B] hover:underline underline-offset-4 decoration-[#3E4834]/35 transition-colors"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3 — Contact Details */}
          <div className="col-span-1 md:order-3 pt-0 space-y-3 text-[13px] md:text-[13.5px] tracking-[0.01em] leading-relaxed text-[#2E342A]/90">
            <p className="text-[#3A4035]">
              Mukteshwar Ridge,
              <br />
              Uttarakhand, India
            </p>
            <p>
              <a
                href="mailto:orchardoasismkt@gmail.com"
                className="text-[11.5px] min-[400px]:text-[12.5px] md:text-[13.5px] whitespace-nowrap hover:text-[#1F241B] hover:underline underline-offset-4 decoration-[#3E4834]/35 transition-colors"
              >
                orchardoasismkt@gmail.com
              </a>
            </p>
            <p>
              <a
                href="tel:+917454806930"
                className="tabular-nums whitespace-nowrap hover:text-[#1F241B] hover:underline underline-offset-4 decoration-[#3E4834]/35 transition-colors"
              >
                +91 7454 806 930
              </a>
            </p>
            <p>
              <a
                href="https://wa.me/917454806930"
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap hover:text-[#1F241B] hover:underline underline-offset-4 decoration-[#3E4834]/35 transition-colors"
              >
                WhatsApp &rarr;
              </a>
            </p>
          </div>
        </div>
      </motion.div>

      {/* LOWER HALF — The Living Wall Diorama */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0.92, y: 20 }}
        animate={wallInView ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 1.2, ease: FOOTER_EASE }}
        className="relative z-10 w-full -mt-4 sm:-mt-6 md:-mt-8 lg:-mt-16 xl:-mt-24 overflow-hidden"
      >
        {/* Center the 840px wall canvas on narrow mobile viewports so the gate & 1918 plaque stay large and legible */}
        <div className="relative w-full h-[180px] md:h-auto flex justify-center items-end overflow-hidden">
          <div
            ref={canvasRef}
            onPointerMove={handlePointerMove}
            onPointerDown={handlePointerDown}
            onPointerLeave={resetPointer}
            onTouchMove={handleTouchMove}
            onTouchEnd={resetPointer}
            style={{ touchAction: "pan-y" }}
            className="relative min-w-[840px] w-full md:min-w-full shrink-0 md:shrink aspect-[3730/1088] touch-pan-y select-none"
          >
            {/* Full-Width Watercolor Base Layer (watermark removed, served via Next.js Image) */}
            <Image
              src="/img/footer.webp"
              alt="Hand-illustrated brick garden wall with ivy, roses, wooden arched gate, solar lamps, and 1918 boundary plaque at Orchard Oasis Mukteshwar"
              fill
              loading="lazy"
              quality={85}
              sizes="100vw"
              className="object-contain object-bottom pointer-events-none select-none"
              draggable={false}
            />

            {/* 13 Exact Live-Cutout Moving Flowers from footer.png */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              {LIVE_FLOWERS.map((patch) => (
                <LiveFlower
                  key={patch.id}
                  patch={patch}
                  pointerX={pointerX}
                  pointerY={pointerY}
                  canvasRef={canvasRef}
                  disabled={prefersReducedMotion}
                />
              ))}
            </div>

            {/* Minimal Click High-Res Leaf Effect (only on flowers & vines, capped at 12) */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-[28]">
              <AnimatePresence>
                {burstLeaves.map((leaf) => (
                  <motion.img
                    key={leaf.id}
                    src={leaf.src}
                    alt=""
                    draggable={false}
                    initial={{
                      x: leaf.x - leaf.size / 2,
                      y: leaf.y - leaf.size / 2,
                      opacity: 0.86,
                      scale: 0.72,
                      rotate: 0,
                    }}
                    animate={{
                      x: [
                        leaf.x - leaf.size / 2,
                        leaf.x - leaf.size / 2 + leaf.dx * 0.55,
                        leaf.x - leaf.size / 2 + leaf.dx,
                      ],
                      y: [
                        leaf.y - leaf.size / 2,
                        leaf.y - leaf.size / 2 + leaf.peakY,
                        leaf.y - leaf.size / 2 + leaf.endY,
                      ],
                      opacity: [0.86, 0.78, 0],
                      scale: [0.75, 0.96, 0.82],
                      rotate: leaf.rotate,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: leaf.duration,
                      ease: [0.22, 0.61, 0.36, 1],
                      times: [0, 0.38, 1],
                    }}
                    style={{
                      width: leaf.size,
                      height: "auto",
                    }}
                    className="absolute top-0 left-0 pointer-events-none select-none will-change-transform drop-shadow-[0_2px_3px_rgba(28,34,22,0.2)]"
                  />
                ))}
              </AnimatePresence>
            </div>

            {/* Solar Lights — Subtle warm-amber #FFD07A radial glow overlays */}
            <div className="pointer-events-none absolute inset-0 z-[18]">
              {SOLAR_LIGHTS.map((light) => {
                const isBright = hoveredSolar === light.id;
                return (
                  <motion.div
                    key={light.id}
                    initial={{ opacity: 0 }}
                    animate={
                      wallInView
                        ? { opacity: isBright ? 0.78 : 0.42 }
                        : { opacity: 0 }
                    }
                    transition={{
                      duration: isBright ? 0.28 : 1.4,
                      delay: isBright ? 0 : 0.3,
                      ease: FOOTER_EASE,
                    }}
                    style={{
                      left: light.left,
                      top: light.top,
                    }}
                    className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/4 flex items-center justify-center p-2 cursor-default"
                    onPointerEnter={() => setHoveredSolar(light.id)}
                    onPointerLeave={() => setHoveredSolar(null)}
                    onPointerDown={() => setHoveredSolar(light.id)}
                    onPointerUp={() => setHoveredSolar(null)}
                    aria-hidden="true"
                  >
                    <div
                      className={`h-8 w-8 sm:h-11 sm:w-11 lg:h-14 lg:w-14 rounded-full transition-transform duration-300 ${
                        wallInView && !isBright && !prefersReducedMotion
                          ? "footer-solar-pulse"
                          : ""
                      } ${isBright ? "scale-115" : ""}`}
                      style={
                        {
                          "--solar-delay": light.delay,
                          background:
                            "radial-gradient(circle, rgba(255, 208, 122, 0.96) 0%, rgba(255, 208, 122, 0.48) 38%, rgba(255, 208, 122, 0) 74%)",
                          filter: "blur(5px)",
                        } as React.CSSProperties
                      }
                    />
                  </motion.div>
                );
              })}
            </div>

            {/* Interactive Hotspot: Wooden Arched Gate -> pre-filled WhatsApp */}
            <a
              href={WHATSAPP_RESERVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Reserve your stay at Orchard Oasis on WhatsApp"
              style={{
                left: "30.4%",
                top: "49.5%",
                width: "12.5%",
                height: "42%",
              }}
              className="group absolute z-30 cursor-pointer rounded-t-[999px] bg-transparent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#2E5D52]/60"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-t-[999px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  boxShadow: "0 0 22px rgba(255, 208, 122, 0.28)",
                  border: "1px solid rgba(255, 248, 232, 0.35)",
                }}
              />
              <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#D5DBCB] bg-[#F7F6F1]/95 px-2.5 py-1 text-[11px] tracking-[0.04em] text-[#2E342A] shadow-sm backdrop-blur-sm opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                Reserve on WhatsApp &rarr;
              </span>
            </a>

            {/* Interactive Hotspot: 1918 Plaque */}
            <button
              type="button"
              aria-label="Est. 1918"
              onMouseEnter={() => setPlaqueActive(true)}
              onMouseLeave={() => setPlaqueActive(false)}
              onFocus={() => setPlaqueActive(true)}
              onBlur={() => setPlaqueActive(false)}
              onClick={() => setPlaqueActive((prev) => !prev)}
              style={{
                left: "45.8%",
                top: "47.2%",
                width: "4.8%",
                height: "9.2%",
              }}
              className="group absolute z-30 cursor-pointer rounded-[3px] bg-transparent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#2E5D52]/60"
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 rounded-[3px] transition-opacity duration-300 ${
                  plaqueActive ? "opacity-100" : "opacity-0"
                }`}
                style={{
                  boxShadow: "0 0 14px rgba(46, 112, 95, 0.35)",
                  border: "1px solid rgba(255, 255, 255, 0.45)",
                }}
              />

              {/* Crisp subtle tooltip */}
              <span
                role="tooltip"
                className={`pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#D5DBCB] bg-[#F7F6F1]/95 px-2.5 py-1 text-[11px] tracking-[0.05em] text-[#2E342A] shadow-sm backdrop-blur-sm transition-all duration-300 ${
                  plaqueActive
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-1"
                }`}
              >
                Est. 1918
              </span>
            </button>
          </div>
        </div>
      </motion.div>

      {/* Bottom Legal / Credits Line beneath the wall curb — always a single line */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-3 sm:px-8 lg:px-12 pt-3 pb-[max(4.5rem,env(safe-area-inset-bottom))] md:py-3">
        <div className="flex flex-nowrap items-center justify-center gap-x-1.5 sm:gap-x-3 whitespace-nowrap text-center text-[8.5px] min-[390px]:text-[9.5px] sm:text-[11px] leading-none tracking-[0.02em] sm:tracking-[0.04em] text-[#5C6255]">
          <span>&copy; 2026 Orchard Oasis Mukteshwar</span>
          <span aria-hidden="true" className="opacity-40">
            &middot;
          </span>
          <Link
            href="/inquire"
            className="hover:text-[#2E342A] hover:underline underline-offset-4 transition-colors"
          >
            Privacy Policy
          </Link>
          <span aria-hidden="true" className="opacity-40">
            &middot;
          </span>
          <span>Kumaon Hills, Uttarakhand</span>
        </div>
      </div>
    </footer>
  );
}
