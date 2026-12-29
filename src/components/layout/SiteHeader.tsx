"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { EDITORIAL_EASE } from "@/components/explore/ExploreMotion";

const NAV_LINKS = [
  { href: "/", label: "Home", subtitle: "Orchard Oasis" },
  { href: "/stay", label: "The Stay", subtitle: "Rooms & Mud House" },
  { href: "/about", label: "About", subtitle: "Our Story & Seasons" },
  { href: "/explore", label: "Explore", subtitle: "Trails & Nearby" },
  { href: "/inquire", label: "Inquire", subtitle: "Dates & Directions" },
] as const;

/**
 * Sticky site header for interior pages (/stay, /about, /explore, /inquire),
 * matching the home hero navbar's exact dimensions, placement, and typography
 * with contrast-only active states (no underline).
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const reduced = useReducedMotion() ?? false;

  // Home page uses its own merged transparent navbar inside HeroSection
  if (pathname === "/") {
    return null;
  }

  return (
    <header className="sticky top-0 z-40 bg-wire-bg border-b border-wire-border">
      <div className="w-full px-5 sm:px-7 md:px-9 h-16 flex items-center justify-between gap-4">
        {/* Brand / Logo — exact match to HeroSection */}
        <Link
          href="/"
          className="text-[15px] min-[400px]:text-base sm:text-lg font-semibold tracking-tight text-wire-ink whitespace-nowrap py-2"
          onClick={() => setMobileMenuOpen(false)}
        >
          Orchard Oasis
        </Link>

        {/* Desktop Navigation — contrast highlight only, no underline */}
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-4 lg:gap-5">
            {NAV_LINKS.map((item) => {
              const isCurrent = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`inline-flex items-center text-[13.5px] sm:text-sm transition-colors whitespace-nowrap ${
                      isCurrent
                        ? "font-semibold text-wire-ink"
                        : "font-medium text-wire-muted hover:text-wire-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile Menu Toggle */}
        <motion.button
          type="button"
          whileTap={reduced ? undefined : { scale: 0.92 }}
          transition={{ duration: 0.14 }}
          className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] -mr-2 text-wire-ink hover:opacity-70 transition-opacity cursor-pointer"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-primary-nav"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          <AnimatePresence mode="wait" initial={false}>
            {mobileMenuOpen ? (
              <motion.span
                key="close"
                initial={
                  reduced
                    ? { opacity: 0 }
                    : { opacity: 0, rotate: -45, scale: 0.85 }
                }
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={
                  reduced
                    ? { opacity: 0 }
                    : { opacity: 0, rotate: 45, scale: 0.85 }
                }
                transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                className="inline-flex"
              >
                <X className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
              </motion.span>
            ) : (
              <motion.span
                key="menu"
                initial={
                  reduced
                    ? { opacity: 0 }
                    : { opacity: 0, rotate: 45, scale: 0.85 }
                }
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={
                  reduced
                    ? { opacity: 0 }
                    : { opacity: 0, rotate: -45, scale: 0.85 }
                }
                transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                className="inline-flex"
              >
                <Menu className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Smoothly Animated Mobile Navigation Drawer */}
      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-primary-nav"
            aria-label="Mobile Primary"
            initial={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
            animate={reduced ? { opacity: 1 } : { height: "auto", opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
            className="md:hidden overflow-hidden border-t border-wire-border bg-wire-bg"
          >
            <ul className="px-5 sm:px-7 py-3 flex flex-col gap-1">
              {NAV_LINKS.map((item, idx) => {
                const isCurrent = pathname === item.href;
                return (
                  <motion.li
                    key={item.href}
                    initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, y: 4 }}
                    transition={{
                      duration: 0.26,
                      delay: reduced ? 0 : 0.04 + idx * 0.035,
                      ease: EDITORIAL_EASE,
                    }}
                  >
                    <Link
                      href={item.href}
                      aria-current={isCurrent ? "page" : undefined}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`group flex items-baseline justify-between gap-4 min-h-[48px] px-2 py-2.5 border-b border-wire-border/50 last:border-b-0 transition-colors ${
                        isCurrent
                          ? "text-wire-ink"
                          : "text-wire-muted hover:text-wire-ink"
                      }`}
                    >
                      <span
                        className={`font-cormorant text-[22px] leading-none ${
                          isCurrent ? "font-semibold" : "font-normal"
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="text-[10.5px] font-sans uppercase tracking-[0.14em] text-[#8c8a84]">
                        {item.subtitle}
                      </span>
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

