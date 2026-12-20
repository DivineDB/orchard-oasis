"use client";

import { useState } from "react";
import { ArrowRight, BedDouble, Users } from "lucide-react";
import { BOOKING_URL, ROOMS } from "@/data/homestay";
import { Reveal, TiltCard } from "./MotionPrimitives";

export function RoomsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeRoom = ROOMS[activeIndex];

  return (
    <section id="rooms" className="sec bg-cocoa text-primary">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow text-primary/75">Rooms &amp; cottages</p>
            <h2 className="h2 mt-4">
              Four quiet rooms,{" "}
              <span className="font-serif italic">all facing the valley.</span>
            </h2>
            <p className="lead mt-4 text-primary/75">
              Each room opens onto orchard air and mountain light — wooden
              floors, warm corners, and unhurried mornings.
            </p>
          </div>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noreferrer"
            className="btn-ghost text-primary"
          >
            Check availability
          </a>
        </div>

        {/* Room selector tabs */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {ROOMS.map((room, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={room.code}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`rounded-2xl border p-4 text-left transition-all ${
                  isActive
                    ? "border-terra bg-cocoa2 shadow-lg"
                    : "border-primary/10 bg-cocoa2/40 hover:border-primary/25 hover:bg-cocoa2/70"
                }`}
              >
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-primary/60">
                  <span>{room.no}</span>
                  <span>{room.code}</span>
                </div>
                <p className="mt-2 text-lg font-medium text-primary">
                  {room.name}
                </p>
                <p className="mt-0.5 text-xs text-primary/70">{room.type}</p>
              </button>
            );
          })}
        </div>

        {/* Active room showcase */}
        <Reveal className="mt-6">
          <div className="grid items-center gap-8 rounded-3xl border border-primary/10 bg-cocoa2 p-5 md:p-8 lg:grid-cols-[3fr_2fr] lg:gap-12">
            <TiltCard max={4} className="overflow-hidden rounded-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeRoom.img}
                alt={`${activeRoom.name} — ${activeRoom.type}`}
                style={{ objectPosition: activeRoom.pos }}
                className="aspect-[16/10] w-full object-cover transition-all duration-500"
              />
            </TiltCard>

            <div className="flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-terra">
                  <span>Room {activeRoom.no}</span>
                  <span>·</span>
                  <span>{activeRoom.type}</span>
                </div>

                <h3 className="mt-3 text-3xl font-normal tracking-tight text-primary md:text-4xl">
                  {activeRoom.name}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-primary/80">
                  {activeRoom.text}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-cocoa/60 px-4 py-2 text-xs text-primary/85">
                    <Users className="h-3.5 w-3.5 text-terra" />
                    {activeRoom.guests}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-cocoa/60 px-4 py-2 text-xs text-primary/85">
                    <BedDouble className="h-3.5 w-3.5 text-terra" />
                    {activeRoom.type}
                  </span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-primary/10 pt-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-primary/55">
                    Tariff
                  </p>
                  <p className="mt-1 text-2xl font-medium text-primary">
                    {activeRoom.priceLabel ?? "Rate on request"}
                  </p>
                </div>

                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn"
                >
                  Book {activeRoom.name}
                  <span className="btn-dot">
                    <ArrowRight className="h-4 w-4 text-primary" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

