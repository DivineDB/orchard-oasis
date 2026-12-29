import Image from "next/image";
import Link from "next/link";
import {
  EditorialImageReveal,
  RevealFade,
  RevealLine,
} from "@/components/explore/ExploreMotion";

const ROOM_PREVIEWS = [
  {
    id: "room-1",
    index: "01",
    name: "Orchard View Room",
    guests: "2 to 3 Guests",
    image: "/img/room1.webp",
    imageAlt: "Sunlit bedroom at Orchard Oasis with warm wood furniture and valley windows",
    highlight: "Bright corner room opening toward the orchard and hills.",
  },
  {
    id: "room-2",
    index: "02",
    name: "Stone House Suite",
    guests: "2 to 4 Guests",
    image: "/img/room2.webp",
    imageAlt: "Spacious stone house bedroom with calm muted bedding and warm flooring",
    highlight: "Thick heritage walls designed for quiet, restful nights.",
  },
  {
    id: "room-3",
    index: "03",
    name: "Timber Ceiling Room",
    guests: "2 to 3 Guests",
    image: "/img/room3.webp",
    imageAlt: "Cozy mountain room featuring painted timber beams and stone accent wall",
    highlight: "Classic hillside character with layered warmth for winter stays.",
  },
] as const;

/**
 * HOME SECTION 3: The Stay Preview
 * Minimal editorial 3-column room preview with staggered scroll-in reveals.
 */
export function StayPreviewSection() {
  return (
    <section className="bg-wire-bg border-b border-wire-border/70 py-14 sm:py-16 md:py-24">
      <div className="wire-container space-y-10 md:space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <RevealFade delay={0.04} y={8}>
              <p className="text-[10.5px] uppercase tracking-[0.2em] text-[#8c8a84]">
                The Stay
              </p>
            </RevealFade>
            <h2 className="font-sans font-semibold text-2xl sm:text-3xl tracking-[-0.03em] text-wire-ink">
              <RevealLine delay={0.1}>
                Rooms &amp;{" "}
                <em className="font-cormorant italic font-normal text-[1.22em] tracking-[-0.01em] text-[#6d675d]">
                  spaces
                </em>
              </RevealLine>
            </h2>
          </div>
          <RevealFade delay={0.18} y={8}>
            <Link
              href="/stay"
              className="inline-flex items-center min-h-[44px] text-[11px] uppercase tracking-[0.16em] text-wire-ink border-b border-wire-ink/60 pb-0.5 self-start sm:self-auto hover:opacity-70 transition-opacity"
            >
              View all rooms &rarr;
            </Link>
          </RevealFade>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-10">
          {ROOM_PREVIEWS.map((room, idx) => (
            <article key={room.id} className="group flex flex-col">
              <EditorialImageReveal
                delay={idx * 0.1}
                className="aspect-[4/3] w-full rounded-none skeleton-parchment border border-wire-border/70"
              >
                <Image
                  src={room.image}
                  alt={room.imageAlt}
                  fill
                  quality={82}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                />
              </EditorialImageReveal>

              <RevealFade
                delay={0.1 + idx * 0.1}
                y={12}
                className="pt-5 space-y-2 flex-1 flex flex-col"
              >
                <p className="text-[10.5px] font-sans tabular-nums tracking-[0.1em] uppercase text-[#8c8a84]">
                  {room.index} &middot; {room.guests}
                </p>
                <h3 className="font-cormorant font-medium text-[26px] leading-tight tracking-[-0.015em] text-wire-ink">
                  {room.name}
                </h3>
                <p className="font-sans text-[14px] leading-[1.68] text-[#4e4941]">
                  {room.highlight}
                </p>
                <div className="pt-2 mt-auto">
                  <Link
                    href="/stay"
                    className="inline-flex items-center min-h-[44px] text-[11px] uppercase tracking-[0.14em] text-wire-ink underline underline-offset-4 hover:opacity-70 transition-opacity"
                  >
                    See details
                  </Link>
                </div>
              </RevealFade>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
