"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { EDITORIAL_EASE } from "@/components/explore/ExploreMotion";
import { EditorialDatePicker } from "@/components/ui/EditorialDatePicker";

const WHATSAPP_NUMBER = "917454806930";

function nextDayIso(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  const dt = new Date(y, m - 1, d + 1);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
}

const SHORT_MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
] as const;

function shortReadable(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${d} ${SHORT_MONTHS[m - 1]}`;
}

function diffNights(startIso: string, endIso: string): number {
  const [sy, sm, sd] = startIso.split("-").map(Number);
  const [ey, em, ed] = endIso.split("-").map(Number);
  if (!sy || !sm || !sd || !ey || !em || !ed) return 0;
  const start = Date.UTC(sy, sm - 1, sd);
  const end = Date.UTC(ey, em - 1, ed);
  return Math.max(0, Math.round((end - start) / 86_400_000));
}

interface RoomWhatsAppWidgetProps {
  idPrefix: string;
  roomLabel: string;
  detailsLine?: string;
  defaultGuests?: number;
  maxGuests?: number;
  ctaLabel?: string;
  className?: string;
}

/**
 * Refined luxury booking widget: open hairline selectors for clear hierarchy
 * leading directly to a prominent full-width WhatsApp booking CTA.
 */
export function RoomWhatsAppWidget({
  idPrefix,
  roomLabel,
  detailsLine,
  defaultGuests = 2,
  maxGuests = 4,
  ctaLabel = "Book Now",
  className = "",
}: RoomWhatsAppWidgetProps) {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(defaultGuests);

  const nights = checkIn && checkOut ? diffNights(checkIn, checkOut) : 0;

  const messageLines = [
    `Hi Orchard Oasis, I'd like to inquire about staying in ${roomLabel}.`,
    detailsLine ?? "",
    checkIn ? `Check-in: ${checkIn}` : "",
    checkOut ? `Check-out: ${checkOut}` : "",
    nights > 0 ? `Stay duration: ${nights} ${nights === 1 ? "night" : "nights"}` : "",
    `Guests: ${guests} ${guests === 1 ? "guest" : "guests"}`,
    "Could you please share availability and seasonal rates?",
  ].filter(Boolean);

  const whatsAppHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    messageLines.join("\n")
  )}`;

  return (
    <div className={`space-y-6 border-t border-wire-border/80 pt-7 ${className}`}>
      {/* Quiet Open Selectors Row (Dates + Guests) */}
      <div className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-7 relative z-30">
          <EditorialDatePicker
            id={`${idPrefix}-checkin`}
            name={`${idPrefix}-checkin`}
            label="Check-in"
            placeholder="Add date"
            value={checkIn}
            onChange={(val) => {
              setCheckIn(val);
              if (checkOut && checkOut <= val) {
                setCheckOut("");
              }
            }}
          />
          <EditorialDatePicker
            id={`${idPrefix}-checkout`}
            name={`${idPrefix}-checkout`}
            label="Check-out"
            placeholder="Add date"
            value={checkOut}
            minDate={checkIn ? nextDayIso(checkIn) : undefined}
            align="right"
            onChange={setCheckOut}
          />
        </div>

        {/* Open Hairline Guests Row */}
        <div className="flex items-center justify-between border-b border-wire-ink/35 pb-2.5">
          <div className="space-y-0.5">
            <span className="block text-[9.5px] font-sans font-medium uppercase tracking-[0.2em] text-[#7c766c]">
              Guests
            </span>
            <div className="relative h-6 overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={guests}
                  aria-live="polite"
                  initial={{ y: 8, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -8, opacity: 0 }}
                  transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                  className="block font-editorial text-[15.5px] tabular-nums text-wire-ink leading-6"
                >
                  {guests} {guests === 1 ? "guest" : "guests"}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <motion.button
              type="button"
              whileTap={{ scale: 0.88 }}
              transition={{ duration: 0.14 }}
              aria-label="Decrease guests"
              onClick={() => setGuests((g) => Math.max(1, g - 1))}
              disabled={guests <= 1}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-wire-ink/25 text-wire-ink hover:border-wire-ink/70 hover:bg-wire-ink/5 disabled:opacity-25 transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <Minus className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.88 }}
              transition={{ duration: 0.14 }}
              aria-label="Increase guests"
              onClick={() => setGuests((g) => Math.min(maxGuests, g + 1))}
              disabled={guests >= maxGuests}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-wire-ink/25 text-wire-ink hover:border-wire-ink/70 hover:bg-wire-ink/5 disabled:opacity-25 transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <Plus className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Subtle Live Nights Summary */}
      <AnimatePresence initial={false}>
        {nights > 0 && (
          <motion.p
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
            className="font-editorial italic text-[14.5px] text-[#5c554b] -mt-2"
          >
            {nights} {nights === 1 ? "night" : "nights"} &middot;{" "}
            {shortReadable(checkIn)} &ndash; {shortReadable(checkOut)}
          </motion.p>
        )}
      </AnimatePresence>

      {/* Prominent Luxury Primary Booking CTA */}
      <motion.a
        href={whatsAppHref}
        target="_blank"
        rel="noopener noreferrer"
        whileTap={{ scale: 0.99 }}
        transition={{ duration: 0.14 }}
        className="group flex items-center justify-between gap-4 w-full min-h-[58px] px-6 sm:px-7 bg-[#1c1b19] text-[#faf8f4] border border-[#1c1b19] shadow-[0_14px_30px_-18px_rgba(28,27,25,0.5)] hover:bg-[#2d2925] hover:border-[#2d2925] transition-colors duration-300"
      >
        <span className="flex flex-col items-start">
          <span className="text-[13px] sm:text-[13.5px] font-sans uppercase tracking-[0.1em] font-semibold leading-tight text-[#faf8f4]">
            {ctaLabel}
          </span>
          <span className="text-[12.5px] font-sans font-normal text-[#ded7ca] leading-tight mt-1">
            Check dates &amp; rates on WhatsApp
          </span>
        </span>
        <ArrowUpRight
          className="h-5 w-5 shrink-0 text-[#f5f0e6] transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </motion.a>
    </div>
  );
}
