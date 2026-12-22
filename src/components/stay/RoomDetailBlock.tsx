import Link from "next/link";
import { WireframeMediaSlot } from "@/components/ui/WireframeMediaSlot";

export interface RoomSpec {
  id: string;
  title: string;
  occupancy: string;
  bedSetup: string;
  amenities: string[];
}

interface RoomDetailBlockProps {
  room: RoomSpec;
}

/**
 * STAY SECTION 2: Room Detail Block (repeated per room)
 * Image gallery placeholder (main photo + thumbnail strip) alongside specs
 * (occupancy, bed setup, key amenities list, "Inquire for this room" button).
 */
export function RoomDetailBlock({ room }: RoomDetailBlockProps) {
  return (
    <article className="border-b border-wire-border py-10 md:py-14">
      <div className="wire-container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left: Image Gallery Placeholder (Main Photo + Thumbnail Strip) */}
        <div className="lg:col-span-7 space-y-3">
          <WireframeMediaSlot
            label={`[${room.title} Main Photo — 4:3]`}
            className="aspect-[4/3]"
          />
          <div className="grid grid-cols-4 gap-3">
            <WireframeMediaSlot label="[Thumb 1]" className="aspect-[4/3]" />
            <WireframeMediaSlot label="[Thumb 2]" className="aspect-[4/3]" />
            <WireframeMediaSlot label="[Thumb 3]" className="aspect-[4/3]" />
            <WireframeMediaSlot label="[Thumb 4]" className="aspect-[4/3]" />
          </div>
        </div>

        {/* Right: Room Specs */}
        <div className="lg:col-span-5 space-y-6 border border-wire-border bg-wire-surface p-6">
          <div className="space-y-1.5">
            <h2 className="text-xl sm:text-2xl font-semibold text-wire-ink">
              {room.title}
            </h2>
            <p className="text-sm text-wire-muted">{room.occupancy}</p>
          </div>

          <div className="space-y-1 border-t border-wire-border pt-4">
            <p className="text-xs uppercase tracking-wider text-wire-muted font-semibold">
              Bed Setup
            </p>
            <p className="text-sm text-wire-ink">{room.bedSetup}</p>
          </div>

          <div className="space-y-2 border-t border-wire-border pt-4">
            <p className="text-xs uppercase tracking-wider text-wire-muted font-semibold">
              Key Amenities
            </p>
            <ul className="space-y-1.5 text-sm text-wire-muted">
              {room.amenities.map((amenity, idx) => (
                <li key={idx}>• {amenity}</li>
              ))}
            </ul>
          </div>

          <div className="pt-2">
            <Link
              href={`/inquire?room=${encodeURIComponent(room.id)}`}
              className="inline-flex items-center justify-center w-full sm:w-auto min-h-[44px] px-6 py-2.5 bg-wire-ink text-wire-surface border border-wire-ink text-sm font-medium"
            >
              Inquire for this room
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

