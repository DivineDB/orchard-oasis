"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import {
  EDITORIAL_EASE,
  RevealFade,
  RevealLine,
} from "@/components/explore/ExploreMotion";
import { EditorialDatePicker } from "@/components/ui/EditorialDatePicker";
import { EditorialSelect } from "@/components/ui/EditorialSelect";

const WHATSAPP_NUMBER = "917454806930";

const ROOM_OPTIONS = [
  "Orchard View Room (Room 01)",
  "Valley Quiet Room (Room 02)",
  "Stone House Room (Room 03)",
  "Hearth Family Suite (Room 04)",
  "The Mud House (Private Cottage)",
  "Full House / Not sure yet",
] as const;

const ROOM_PARAM_MAP: Record<string, string> = {
  "room-1": "Orchard View Room (Room 01)",
  "room-2": "Valley Quiet Room (Room 02)",
  "room-3": "Stone House Room (Room 03)",
  "room-4": "Hearth Family Suite (Room 04)",
  "mud-house": "The Mud House (Private Cottage)",
};

const FIND_US_OPTIONS = [
  "Google Search",
  "Instagram",
  "Friend or Family",
  "Airbnb / Booking Platform",
  "Other",
] as const;

function nextDayIso(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  const dt = new Date(y, m - 1, d + 1);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
}

/**
 * INQUIRE SECTION 1 (Right): Effortless Minimal Underline Editorial Inquiry Form
 * Uses custom-themed date pickers, guest stepper, and dropdown menu.
 */
export function InquiryForm() {
  const searchParams = useSearchParams();
  const initialRoomParam = searchParams.get("room") ?? "";
  const initialRoom = ROOM_PARAM_MAP[initialRoomParam] ?? "";

  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [room, setRoom] = useState(initialRoom);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [message, setMessage] = useState("");
  const [source, setSource] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  function resetForm() {
    setSubmitted(false);
    setName("");
    setEmail("");
    setRoom("");
    setCheckIn("");
    setCheckOut("");
    setGuests(2);
    setMessage("");
    setSource("");
  }

  const whatsAppText = [
    room
      ? `Hi Orchard Oasis, I'd like to inquire about staying in ${room}.`
      : "Hi Orchard Oasis, I'd like to inquire about a stay.",
    name ? `Name: ${name}` : "",
    checkIn ? `Check-in: ${checkIn}` : "",
    checkOut ? `Check-out: ${checkOut}` : "",
    `Guests: ${guests}`,
    source ? `Found via: ${source}` : "",
    message ? `Note: ${message}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const whatsAppHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    whatsAppText
  )}`;

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <RevealFade immediate delay={0.18} y={10}>
          <p className="text-[10px] uppercase tracking-[0.18em] text-[#8c8a84]">
            Write to Us
          </p>
        </RevealFade>
        <h2
          id="inquiry-form-heading"
          className="font-cormorant font-medium text-[34px] sm:text-[40px] leading-[1.08] tracking-[-0.015em] text-wire-ink"
        >
          <RevealLine immediate delay={0.24}>
            Get <em className="italic font-normal text-[#6d675d]">in</em> touch
          </RevealLine>
        </h2>
      </div>

      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="inquiry-success"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            className="border-t border-wire-ink/25 pt-8 space-y-5"
          >
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#8c8a84]">
              Inquiry Received
            </p>
            <p className="font-editorial text-xl sm:text-2xl leading-[1.35] text-wire-ink">
              Thank you{name ? `, ${name.split(" ")[0]}` : ""}—your note has
              been received.
            </p>
            <p className="font-editorial text-[14.5px] leading-[1.7] text-[#45433e] max-w-[44ch]">
              We&apos;ll reply shortly at{" "}
              <span className="text-wire-ink">{email || "your email"}</span>{" "}
              with availability, rates, and seasonal details for your stay at
              Orchard Oasis.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-6">
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[44px] text-[11px] uppercase tracking-[0.16em] text-wire-ink border-b border-wire-ink pb-0.5 hover:opacity-70 transition-opacity"
              >
                Send on WhatsApp instead &rarr;
              </a>
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center min-h-[44px] text-[11px] uppercase tracking-[0.16em] text-[#7c7972] hover:text-wire-ink transition-colors cursor-pointer"
              >
                Send another message
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="inquiry-form"
            aria-labelledby="inquiry-form-heading"
            onSubmit={handleSubmit}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            className="space-y-7"
          >
            <RevealFade immediate delay={0.28} y={12}>
              <label
                htmlFor="inquiry-name"
                className="block text-[10px] uppercase tracking-[0.18em] text-[#7c7972] mb-1.5"
              >
                Name <span aria-hidden="true">*</span>
              </label>
              <input
                id="inquiry-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-transparent border-0 border-b border-wire-ink/40 rounded-none px-0 py-2.5 text-[15px] font-editorial text-wire-ink focus:outline-none focus:border-wire-ink transition-colors"
              />
            </RevealFade>

            <RevealFade immediate delay={0.33} y={12}>
              <label
                htmlFor="inquiry-email"
                className="block text-[10px] uppercase tracking-[0.18em] text-[#7c7972] mb-1.5"
              >
                E-mail <span aria-hidden="true">*</span>
              </label>
              <input
                id="inquiry-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent border-0 border-b border-wire-ink/40 rounded-none px-0 py-2.5 text-[15px] font-editorial text-wire-ink focus:outline-none focus:border-wire-ink transition-colors"
              />
            </RevealFade>

            {/* Custom Editorial Date Pickers */}
            <RevealFade immediate delay={0.38} y={12} className="relative z-30">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 sm:gap-6">
                <EditorialDatePicker
                  id="inquiry-checkin"
                  name="checkIn"
                  label="Check-in"
                  value={checkIn}
                  onChange={(val) => {
                    setCheckIn(val);
                    if (checkOut && val && val >= checkOut) {
                      setCheckOut("");
                    }
                  }}
                />
                <EditorialDatePicker
                  id="inquiry-checkout"
                  name="checkOut"
                  label="Check-out"
                  align="right"
                  value={checkOut}
                  minDate={checkIn ? nextDayIso(checkIn) : undefined}
                  onChange={setCheckOut}
                />
              </div>
            </RevealFade>

            {/* Guest Stepper + Custom Dropdown */}
            <RevealFade immediate delay={0.42} y={12} className="relative z-20">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 sm:gap-6 items-end">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-[#7c7972] mb-1.5">
                    Guests
                  </span>
                  <div className="flex items-center justify-between border-b border-wire-ink/40 py-1.5">
                    <button
                      type="button"
                      aria-label="Decrease guests"
                      onClick={() => setGuests((g) => Math.max(1, g - 1))}
                      disabled={guests <= 1}
                      className="w-9 h-9 rounded-full inline-flex items-center justify-center text-base font-mono text-wire-ink hover:bg-wire-ink/8 disabled:opacity-30 transition-colors cursor-pointer disabled:cursor-not-allowed"
                    >
                      &minus;
                    </button>
                    <span
                      aria-live="polite"
                      className="font-editorial text-[15.5px] tabular-nums text-wire-ink"
                    >
                      {guests} {guests === 1 ? "guest" : "guests"}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase guests"
                      onClick={() => setGuests((g) => Math.min(16, g + 1))}
                      disabled={guests >= 16}
                      className="w-9 h-9 rounded-full inline-flex items-center justify-center text-base font-mono text-wire-ink hover:bg-wire-ink/8 disabled:opacity-30 transition-colors cursor-pointer disabled:cursor-not-allowed"
                    >
                      +
                    </button>
                  </div>
                </div>

                <EditorialSelect
                  id="inquiry-source"
                  name="source"
                  label="How did you find us?"
                  placeholder="Select an option"
                  options={FIND_US_OPTIONS}
                  value={source}
                  onChange={setSource}
                />
              </div>
            </RevealFade>

            <RevealFade immediate delay={0.44} y={12} className="relative z-20">
              <EditorialSelect
                id="inquiry-room"
                name="room"
                label="Preferred Room / Space"
                placeholder="Choose a room (optional)"
                options={ROOM_OPTIONS}
                value={room}
                onChange={setRoom}
              />
            </RevealFade>

            <RevealFade immediate delay={0.47} y={12} className="relative z-10">
              <label
                htmlFor="inquiry-message"
                className="block text-[10px] uppercase tracking-[0.18em] text-[#7c7972] mb-1.5"
              >
                Message
              </label>
              <textarea
                id="inquiry-message"
                name="message"
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Room preference, meal notes, or any questions..."
                className="w-full bg-transparent border-0 border-b border-wire-ink/40 rounded-none px-0 py-2.5 text-[15px] font-editorial text-wire-ink placeholder:text-[#a8a49c] resize-none focus:outline-none focus:border-wire-ink transition-colors"
              />
            </RevealFade>

            <RevealFade immediate delay={0.52} y={10} className="pt-2 space-y-4">
              <button
                type="submit"
                className="w-full min-h-[48px] border border-wire-ink bg-wire-ink text-[#faf8f5] text-[10.5px] uppercase tracking-[0.22em] font-medium hover:bg-[#312d28] hover:border-[#312d28] transition-colors duration-300 cursor-pointer"
              >
                Send Inquiry
              </button>

              <p className="text-center font-editorial text-[13.5px] text-[#7c7972]">
                Prefer a quicker reply?{" "}
                <a
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-wire-ink underline underline-offset-4 hover:opacity-70 transition-opacity"
                >
                  Chat on WhatsApp &rarr;
                </a>
              </p>
            </RevealFade>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
