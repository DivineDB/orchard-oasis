"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { BOOKING_URL, ROOMS } from "@/data/homestay";
import { Reveal, TiltCard, WordReveal } from "./MotionPrimitives";

const formatINR = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;
const labelCls = "block text-xs font-bold uppercase tracking-[0.18em] text-ink";
const fieldCls =
  "mt-2 h-12 w-full rounded-xl border border-bark/25 bg-white/70 px-4 text-base text-bark outline-none transition-colors focus:border-terra";

export function StayEstimator() {
  const [roomIndex, setRoomIndex] = useState(0);
  const [nights, setNights] = useState(2);
  const { price } = ROOMS[roomIndex];

  return (
    <section id="estimator" className="bg-paper pb-20 md:pb-28">
      <div className="wrap">
        <div className="grid items-center gap-10 rounded-3xl bg-sand p-6 sm:p-10 md:p-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow text-terrad">Stay estimator</p>
            <h2 className="h2 mt-4 text-bark">
              <WordReveal
                className="!justify-start"
                segments={[
                  { text: "Plan a simple" },
                  { text: "stay total", className: "font-serif italic" },
                ]}
              />
            </h2>
            <p className="lead mt-5 max-w-md text-ink">
              Pick a room and nights to see an indicative total before tax.
              Final rates are confirmed when you book.
            </p>
          </div>

          <Reveal>
            <TiltCard
              max={4}
              className="rounded-3xl bg-card p-6 shadow-[0_30px_60px_-30px_rgba(60,30,10,0.5)] md:p-8"
            >
              <label className={labelCls}>
                Room
                <select
                  value={roomIndex}
                  onChange={(e) => setRoomIndex(Number(e.target.value))}
                  className={fieldCls}
                >
                  {ROOMS.map((room, idx) => (
                    <option key={room.code} value={idx}>
                      {room.name} · {room.type} ·{" "}
                      {room.price
                        ? `${formatINR(room.price)}/night`
                        : "rate on request"}
                    </option>
                  ))}
                </select>
              </label>

              <label className={`${labelCls} mt-5`}>
                Nights
                <input
                  type="number"
                  min={1}
                  max={30}
                  value={nights}
                  onChange={(e) =>
                    setNights(
                      Math.min(30, Math.max(1, Number(e.target.value) || 1))
                    )
                  }
                  className={fieldCls}
                />
              </label>

              <div className="mt-6 rounded-2xl bg-sand p-5 md:p-6">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-ink">
                  Indicative total
                </p>
                <p className="mt-2 text-5xl leading-none text-terrad md:text-6xl">
                  {price ? formatINR(price * nights) : "On request"}
                </p>
                <p className="mt-3 text-sm text-ink">
                  An estimate before 5% tax. Breakfast packages available. The
                  final price is confirmed when you book.
                </p>
              </div>

              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noreferrer"
                className="btn mt-6 w-full justify-between"
              >
                Request this stay
                <span className="btn-dot">
                  <ArrowRight className="h-4 w-4 text-primary" />
                </span>
              </a>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

