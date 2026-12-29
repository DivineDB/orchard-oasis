import Image from "next/image";
import {
  EditorialImageReveal,
  HairlineRule,
  RevealFade,
  RevealLine,
} from "@/components/explore/ExploreMotion";

interface PropertyHighlight {
  id: string;
  index: string;
  timing: string;
  title: string;
  image: string;
  imageAlt: string;
  description: string;
}

const PROPERTY_HIGHLIGHTS: readonly PropertyHighlight[] = [
  {
    id: "orchard-trails",
    index: "01",
    timing: "Year-round",
    title: "Orchard Trails",
    image: "/img/explore-orchard-trails.webp",
    imageAlt:
      "Terraced dirt path lined with blooming pink and white fruit trees overlooking the Mukteshwar valley",
    description:
      "Follow quiet terraced footpaths beneath peach, plum, and apple trees — framed by soft blossoms in spring and fresh fruit through the warmer months.",
  },
  {
    id: "stargazing-dusk",
    index: "02",
    timing: "Clear evenings",
    title: "Stargazing & Dusk",
    image: "/img/explore-stargazing.webp",
    imageAlt:
      "Deep blue night sky above the lit Kumaon hills with clear stars and the Orion constellation",
    description:
      "Above the glow of the town, Orchard Oasis settles into deep indigo skies where constellations rise crisply over the scattered lights of the valley below.",
  },
  {
    id: "bonfire",
    index: "03",
    timing: "Chilly nights",
    title: "Evening Bonfire",
    image: "/img/explore-bonfire.webp",
    imageAlt:
      "Guests gathered around a warm glowing evening bonfire under the night sky at Orchard Oasis",
    description:
      "As mountain air turns crisp after sunset, gather around a crackling wood fire for quiet conversation, warmth, and long nights under the stars.",
  },
] as const;

/**
 * EXPLORE SECTION 1: On-Property Highlights
 * Minimal 3-column editorial gallery with smooth scroll reveals and zero hover effects.
 */
export function OnPropertyHighlightsSection() {
  return (
    <section
      id="on-property"
      aria-label="On-Property Highlights"
      className="scroll-mt-20 py-12 sm:py-16 md:py-24 bg-wire-bg border-b border-wire-border/70"
    >
      <div className="wire-container space-y-10 md:space-y-14">
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <RevealFade delay={0.04} y={10}>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#8c8a84]">
                  On the Property
                </p>
              </RevealFade>
              <h2 className="font-sans font-semibold text-2xl sm:text-3xl tracking-[-0.03em] text-wire-ink">
                <RevealLine delay={0.1}>
                  Life at{" "}
                  <em className="font-cormorant italic font-normal text-[1.22em] tracking-[-0.01em] text-[#6d675d]">
                    Orchard Oasis
                  </em>
                </RevealLine>
              </h2>
            </div>

            <RevealFade delay={0.2} y={12}>
              <p className="font-editorial text-[15px] leading-[1.65] text-[#5c5a54] max-w-[38ch]">
                Everything worth slowing down for starts just outside your door.
              </p>
            </RevealFade>
          </div>
          <HairlineRule delay={0.18} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-10 md:gap-y-12">
          {PROPERTY_HIGHLIGHTS.map((item, idx) => (
            <article key={item.id} className="flex flex-col">
              <EditorialImageReveal
                delay={idx * 0.12}
                className="aspect-[4/3] w-full bg-wire-slot border border-wire-border/60"
              >
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  quality={85}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </EditorialImageReveal>

              <RevealFade
                delay={0.14 + idx * 0.12}
                y={14}
                className="pt-5 space-y-2.5 flex-1 flex flex-col"
              >
                <p className="text-[10.5px] font-sans tabular-nums uppercase tracking-[0.12em] text-[#8c8a84]">
                  {item.index} &middot; {item.timing}
                </p>
                <h3 className="font-cormorant font-medium text-[28px] leading-tight tracking-[-0.015em] text-wire-ink">
                  {item.title}
                </h3>
                <p className="font-sans text-[14.5px] leading-[1.7] text-[#4a4843]">
                  {item.description}
                </p>
              </RevealFade>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
