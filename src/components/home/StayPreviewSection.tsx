import Link from "next/link";
import { WireframeMediaSlot } from "@/components/ui/WireframeMediaSlot";

const ROOM_PREVIEWS = [
  {
    id: "room-1",
    name: "[Room 1 Name]",
    guests: "[Max Guests: e.g., 2–3 Guests]",
    highlight: "[1-line room highlight slot]",
  },
  {
    id: "room-2",
    name: "[Room 2 Name]",
    guests: "[Max Guests: e.g., 2–4 Guests]",
    highlight: "[1-line room highlight slot]",
  },
  {
    id: "room-3",
    name: "[Room 3 Name]",
    guests: "[Max Guests: e.g., 4 Guests]",
    highlight: "[1-line room highlight slot]",
  },
] as const;

/**
 * HOME SECTION 3: The Stay Preview
 * 3-column card grid (1 column on mobile) with image slot, room name,
 * max guests, 1-line highlight, and link to The Stay page.
 */
export function StayPreviewSection() {
  return (
    <section className="border-b border-wire-border py-12 md:py-16">
      <div className="wire-container space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-wider text-wire-muted font-semibold">
              [Section Label: The Stay]
            </p>
            <h2 className="text-xl sm:text-2xl font-semibold text-wire-ink">
              [Rooms &amp; Cottage Preview]
            </h2>
          </div>
          <Link
            href="/stay"
            className="inline-flex items-center min-h-[44px] text-sm font-medium text-wire-ink underline underline-offset-4"
          >
            View all rooms
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ROOM_PREVIEWS.map((room) => (
            <article
              key={room.id}
              className="border border-wire-border bg-wire-surface flex flex-col"
            >
              <WireframeMediaSlot
                label="[Room Photo — 4:3]"
                className="aspect-[4/3] border-0 border-b border-wire-border"
              />
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <h3 className="text-lg font-semibold text-wire-ink">
                    {room.name}
                  </h3>
                  <p className="text-xs text-wire-muted">{room.guests}</p>
                  <p className="text-sm text-wire-muted pt-1">
                    {room.highlight}
                  </p>
                </div>
                <Link
                  href="/stay"
                  className="inline-flex items-center min-h-[44px] text-sm font-medium text-wire-ink underline underline-offset-4"
                >
                  See room details
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

