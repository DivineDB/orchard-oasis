"use client";

import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { EditorialDatePicker } from "@/components/ui/EditorialDatePicker";

const WHATSAPP_NUMBER = "917454806930";

function nextDayIso(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  const dt = new Date(y, m - 1, d + 1);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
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
 * Compact inline date-picker + guest stepper + single WhatsApp inquiry button
 * for Stay page rooms and The Mud House.
 */
export function RoomWhatsAppWidget({
  idPrefix,
  roomLabel,
  detailsLine,
  defaultGuests = 2,
  maxGuests = 4,
  ctaLabel = "Inquire on WhatsApp",
  className = "",
}: RoomWhatsAppWidgetProps) {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(defaultGuests);

  const messageLines = [
    `Hi Orchard Oasis, I'd like to inquire about staying in ${roomLabel}.`,
    detailsLine ?? "",
    checkIn ? `Check-in: ${checkIn}` : "",
    checkOut ? `Check-out: ${checkOut}` : "",
    `Guests: ${guests} ${guests === 1 ? "guest" : "guests"}`,
    "Could you please share availability and seasonal rates?",
  ].filter(Boolean);

  const whatsAppHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    messageLines.join("\n")
  )}`;

  return (
    <div className={`space-y-5 pt-2 ${className}`}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 relative z-30">
        <EditorialDatePicker
          id={`${idPrefix}-checkin`}
          name={`${idPrefix}-checkin`}
          label="Check-in"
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
          value={checkOut}
          minDate={checkIn ? nextDayIso(checkIn) : undefined}
          align="right"
          onChange={setCheckOut}
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-5">
        {/* Guest Stepper */}
        <div className="sm:w-[180px] shrink-0">
          <p className="block text-[10px] font-sans uppercase tracking-[0.18em] text-[#7c7972] mb-1.5">
            Guests
          </p>
          <div className="flex items-center justify-between border-b border-wire-ink/35 min-h-[46px]">
            <button
              type="button"
              aria-label="Decrease guests"
              onClick={() => setGuests((g) => Math.max(1, g - 1))}
              disabled={guests <= 1}
              className="inline-flex h-10 w-10 items-center justify-center text-base text-wire-ink hover:bg-wire-ink/6 disabled:opacity-30 transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              &minus;
            </button>
            <span
              aria-live="polite"
              className="font-editorial text-[15px] tabular-nums text-wire-ink"
            >
              {guests} {guests === 1 ? "guest" : "guests"}
            </span>
            <button
              type="button"
              aria-label="Increase guests"
              onClick={() => setGuests((g) => Math.min(maxGuests, g + 1))}
              disabled={guests >= maxGuests}
              className="inline-flex h-10 w-10 items-center justify-center text-base text-wire-ink hover:bg-wire-ink/6 disabled:opacity-30 transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              +
            </button>
          </div>
        </div>

        {/* Single WhatsApp Inquiry Button */}
        <a
          href={whatsAppHref}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex flex-1 w-full sm:w-auto items-center justify-center gap-2.5 min-h-[48px] px-7 bg-wire-ink text-[#faf8f5] border border-wire-ink text-[10.5px] uppercase tracking-[0.2em] font-medium hover:bg-[#312d28] hover:border-[#312d28] transition-colors duration-300"
        >
          <span>{ctaLabel}</span>
          <ArrowUpRight
            className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </div>
  );
}

