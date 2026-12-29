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
        <div className="mx-auto max-w-[960px]">
          <HairlineRule />

          <div className="flex items-end justify-between gap-6 pt-10 pb-5">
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

            {/* Transparent die-cut sticker with thick white outline, no shadow & laminated hover shine */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, rotate: 0, scale: 0.96, y: 4 }}
              whileInView={{ opacity: 1, rotate: 2, scale: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.65, delay: 0.14, ease: EDITORIAL_EASE }}
              className="group relative shrink-0 mr-1 sm:mr-2 -mb-1 w-14 sm:w-16 md:w-[76px] select-none cursor-pointer"
              style={{
                filter:
                  "drop-shadow(2.5px 0 0 #ffffff) drop-shadow(-2.5px 0 0 #ffffff) drop-shadow(0 2.5px 0 #ffffff) drop-shadow(0 -2.5px 0 #ffffff) drop-shadow(2px 2px 0 #ffffff) drop-shadow(-2px 2px 0 #ffffff) drop-shadow(2px -2px 0 #ffffff) drop-shadow(-2px -2px 0 #ffffff)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/houseSticker.png"
                alt=""
                draggable={false}
                className="block w-full h-auto pointer-events-none transition-transform duration-500 ease-out group-hover:-rotate-1 group-hover:scale-[1.015]"
                style={{
                  filter: "brightness(0.84) contrast(0.96) saturate(0.82) sepia(0.08)",
                }}
              />

              {/* Subtle paper grain overlay masked to sticker silhouette */}
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.14] mix-blend-multiply"
                style={{
                  backgroundImage: 'url("/img/natural-paper.png")',
                  backgroundRepeat: "repeat",
                  WebkitMaskImage: 'url("/img/houseSticker.png")',
                  WebkitMaskSize: "contain",
                  WebkitMaskRepeat: "no-repeat",
                  WebkitMaskPosition: "center",
                  maskImage: 'url("/img/houseSticker.png")',
                  maskSize: "contain",
                  maskRepeat: "no-repeat",
                  maskPosition: "center",
                }}
              />

              {/* Laminated sticker diagonal gloss shine sweep on hover */}
              <div
                className="pointer-events-none absolute inset-0 overflow-hidden"
                style={{
                  WebkitMaskImage: 'url("/img/houseSticker.png")',
                  WebkitMaskSize: "contain",
                  WebkitMaskRepeat: "no-repeat",
                  WebkitMaskPosition: "center",
                  maskImage: 'url("/img/houseSticker.png")',
                  maskSize: "contain",
                  maskRepeat: "no-repeat",
                  maskPosition: "center",
                }}
              >
                <div
                  className="absolute -inset-y-4 -left-full w-[65%] -skew-x-[22deg] opacity-0 group-hover:opacity-100 group-hover:translate-x-[340%] transition-all duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.62) 50%, rgba(255,255,255,0) 100%)",
                  }}
                />
              </div>
            </motion.div>
          </div>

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
