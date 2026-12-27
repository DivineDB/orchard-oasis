"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { EDITORIAL_EASE } from "@/components/explore/ExploreMotion";

/**
 * Minimal floating scroll-to-top button appearing after scrolling down.
 * Uses Lenis smooth scroll when available.
 */
export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setVisible(window.scrollY > 420);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function scrollToTop() {
    const lenis = window.__lenis;
    if (lenis) {
      lenis.scrollTo(0, {
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
          className="fixed right-[1.25rem] md:right-6 bottom-[calc(4.35rem+env(safe-area-inset-bottom,0px))] md:bottom-6 z-40 w-9 h-9 md:w-10 md:h-10 rounded-full bg-wire-bg/90 backdrop-blur-sm border border-wire-ink/25 text-wire-ink inline-flex items-center justify-center shadow-sm hover:bg-wire-ink hover:text-wire-surface hover:border-wire-ink active:scale-95 transition-all duration-200 cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

