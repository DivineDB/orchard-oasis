"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

const NAV_LINKS = [
  { href: "/stay", label: "The Stay", subtitle: "Rooms & Mud House" },
  { href: "/about", label: "About", subtitle: "Our Story & Seasons" },
  { href: "/explore", label: "Explore", subtitle: "Trails & Nearby" },
  { href: "/inquire", label: "Inquire", subtitle: "Dates & Directions" },
] as const;

/**
 * HOME SECTION 1: Full-Screen Luxury Editorial Hero
 * Framed /img/landing.png with a seamless fixed navbar whose exact layout and
 * text placement stay identical before and after scrolling past the hero.
 */
export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const shouldReduceMotion = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 40]);

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = sectionRef.current?.offsetHeight ?? window.innerHeight;
      setIsScrolled(window.scrollY > Math.max(40, heroHeight - 80));
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  // Lock background scroll while full-screen mobile menu is open
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileMenuOpen]);

  return (
    <section
      ref={sectionRef}
      aria-label="Orchard Oasis Mukteshwar"
      className="relative w-full h-[92svh] sm:h-[96svh] md:h-[100svh] min-h-[620px] bg-[#E9EBE4] overflow-hidden p-1.5 sm:p-2"
    >
      <h1 className="sr-only">Orchard Oasis Mukteshwar</h1>

      <div className="relative w-full h-full rounded-none overflow-hidden bg-[#241A14]">
        {/* Full-bleed background painting zoomed & top-anchored to crop bottom-right watermark */}
        <motion.div
          className="absolute inset-0 -top-4 -bottom-12 will-change-transform"
          style={shouldReduceMotion ? undefined : { y: parallaxY }}
          initial={shouldReduceMotion ? false : { scale: 1.11 }}
          animate={shouldReduceMotion ? undefined : { scale: 1.06 }}
          transition={{ duration: 2, ease: LUXURY_EASE }}
        >
          <Image
            src="/img/landing.png"
            alt="Orchard Oasis Mukteshwar framed by dark overarching orchard trees"
            fill
            priority
            quality={95}
            sizes="(max-width: 768px) 220vw, 100vw"
            className="w-full h-full object-cover object-top scale-[1.06] pointer-events-none"
          />
        </motion.div>

        {/* Subtle radial vignette + recessed gallery inner shadow */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(24,16,12,0.52)_100%)] shadow-[inset_0_-18px_36px_rgba(24,16,12,0.18)] pointer-events-none"
        />

        {/* Tactile paper grain overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[url('/img/natural-paper.png')] bg-repeat opacity-20 mix-blend-overlay pointer-events-none"
        />

        {/* Bottom-left subtle location stamp */}
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={shouldReduceMotion ? undefined : { opacity: 0.6 }}
          transition={{ duration: 0.9, delay: 0.4, ease: LUXURY_EASE }}
          className="pointer-events-none absolute bottom-6 left-6 sm:left-10 z-20 font-sans text-[10px] tracking-[0.12em] text-[#F4EFE6]/65"
        >
          Mukteshwar, Kumaon &middot; Est. 1918
        </motion.p>
      </div>

      {/* Fixed Navbar: tucked inside arch spandrels, identical placement before & after scroll */}
      <motion.nav
        aria-label="Primary"
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={shouldReduceMotion ? undefined : { opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.4, ease: LUXURY_EASE }}
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
          isScrolled
            ? "bg-wire-bg border-b border-wire-border text-wire-ink"
            : "bg-transparent border-b border-transparent text-[#F5F1E8]"
        }`}
      >
        <div className="w-full px-5 sm:px-7 md:px-9 h-16 flex items-center justify-between gap-4">
          {/* Brand / Logo — exact same placement & weight as other pages */}
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className={`text-[15px] min-[400px]:text-base sm:text-lg font-semibold tracking-tight transition-colors whitespace-nowrap py-2 ${
              isScrolled ? "text-wire-ink" : "text-[#F5F1E8]"
            }`}
          >
            Orchard Oasis
          </Link>

          {/* Desktop Navigation — compact single line tucked in right arch, no Home */}
          <ul className="hidden md:flex items-center gap-4 lg:gap-5">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`inline-flex items-center text-[13.5px] sm:text-sm font-medium transition-colors whitespace-nowrap ${
                    isScrolled
                      ? "text-wire-muted hover:text-wire-ink"
                      : "text-[#F5F1E8]/85 hover:text-[#F5F1E8]"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Toggle */}
          <motion.button
            type="button"
            whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
            transition={{ duration: 0.14 }}
            className={`md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] -mr-2 hover:opacity-70 transition-opacity cursor-pointer ${
              isScrolled ? "text-wire-ink" : "text-[#F5F1E8]"
            }`}
            aria-expanded={mobileMenuOpen}
            aria-controls="hero-mobile-nav"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <Menu className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
          </motion.button>
        </div>
      </motion.nav>

      {/* Full-Screen Mobile Navigation Overlay — clean solid bg-wire-bg, never overlaps hero painting */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="hero-mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.24, ease: LUXURY_EASE }}
            className="md:hidden fixed inset-0 z-[60] bg-wire-bg text-wire-ink flex flex-col justify-between"
          >
            {/* Top header bar inside full-screen menu matching navbar placement */}
            <div className="w-full px-5 sm:px-7 h-16 flex items-center justify-between gap-4 border-b border-wire-border/70">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="text-[15px] min-[400px]:text-base font-semibold tracking-tight whitespace-nowrap py-2 text-wire-ink"
              >
                Orchard Oasis
              </Link>

              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] -mr-2 text-wire-ink hover:opacity-70 transition-opacity cursor-pointer"
              >
                <X className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
              </button>
            </div>

            {/* Clean vertically centered navigation list */}
            <ul className="wire-container px-7 py-10 flex flex-col divide-y divide-wire-border/60 my-auto">
              {NAV_LINKS.map((item, idx) => (
                <motion.li
                  key={item.href}
                  initial={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.32,
                    delay: shouldReduceMotion ? 0 : 0.05 + idx * 0.05,
                    ease: LUXURY_EASE,
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-baseline justify-between gap-4 py-5 text-wire-ink hover:opacity-70 transition-opacity"
                  >
                    <span className="font-cormorant text-[28px] font-normal leading-none tracking-[-0.01em]">
                      {item.label}
                    </span>
                    <span className="text-[10.5px] font-sans uppercase tracking-[0.14em] text-[#8c8a84]">
                      {item.subtitle}
                    </span>
                  </Link>
                </motion.li>
              ))}
            </ul>

            {/* Quiet footer note */}
            <div className="wire-container px-7 py-6 border-t border-wire-border/50">
              <p className="font-sans text-[11px] tracking-[0.06em] text-wire-muted">
                Mukteshwar, Kumaon Hills &middot; Est. 1918
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
