"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import {
  EDITORIAL_EASE,
  HairlineRule,
  RevealFade,
  RevealLine,
} from "@/components/explore/ExploreMotion";

const FAQ_ITEMS = [
  {
    id: "faq-meals",
    question: "How do meals work at the homestay?",
    answer:
      "Fresh home-cooked Kumaoni and North Indian meals are prepared daily by our resident cooks, Pawan and Rakesh. Just let us know your preferences ahead of arrival.",
  },
  {
    id: "faq-wifi",
    question: "Is Wi-Fi available for remote work?",
    answer:
      "Yes, we have reliable Wi-Fi across the property along with peaceful indoor and veranda spaces suited for quiet workdays.",
  },
  {
    id: "faq-heaters",
    question: "Are room heaters provided in winter?",
    answer:
      "Room heaters and warm layered blankets are available during the colder months so the stone rooms stay comfortable through chilly Mukteshwar nights.",
  },
  {
    id: "faq-cabs-parking",
    question: "What about parking and local cabs?",
    answer:
      "We can help arrange trusted local taxis for pickups from Kathgodam, Pantnagar, or day trips around Mukteshwar. Share your arrival time when you inquire.",
  },
  {
    id: "faq-checkin",
    question: "What are check-in and check-out times?",
    answer:
      "Standard check-in is from 1:00 PM and check-out is by 11:00 AM. Early arrivals or late departures can usually be accommodated with prior notice.",
  },
] as const;

/**
 * INQUIRE SECTION 3: Minimal Editorial FAQ with smooth animated accordion.
 */
export function MiniFaqSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section
      aria-labelledby="faq-heading"
      className="pt-10 pb-16 sm:py-16 lg:py-24"
    >
      <div className="wire-container">
        <div className="mx-auto max-w-[960px] space-y-10">
          <HairlineRule />

          <h2
            id="faq-heading"
            className="font-sans font-semibold text-2xl sm:text-3xl tracking-[-0.03em] text-wire-ink"
          >
            <RevealLine delay={0.08}>
              Common{" "}
              <em className="font-cormorant italic font-normal text-[1.22em] tracking-[-0.01em] text-[#6d675d]">
                questions
              </em>
            </RevealLine>
          </h2>

          <div className="border-t border-wire-ink/20">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <RevealFade
                  key={item.id}
                  delay={0.06 + idx * 0.05}
                  y={10}
                  className="border-b border-wire-ink/20"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${item.id}-panel`}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full cursor-pointer flex items-center justify-between gap-4 py-5 min-h-[56px] text-left text-[15px] sm:text-[15.5px] font-editorial text-wire-ink hover:opacity-75 transition-opacity"
                  >
                    <span>{item.question}</span>
                    <motion.span
                      aria-hidden="true"
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                      className="text-wire-muted font-mono text-base leading-none shrink-0 inline-block origin-center"
                    >
                      +
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`${item.id}-panel`}
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 max-w-[62ch] font-editorial text-[14.5px] leading-[1.68] text-[#45433e]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </RevealFade>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
