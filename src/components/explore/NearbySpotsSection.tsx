import Image from "next/image";
import {
  EditorialImageReveal,
  HairlineRule,
  RevealFade,
  RevealLine,
} from "@/components/explore/ExploreMotion";

interface NearbySpot {
  id: string;
  title: string;
  locationLine1: string;
  locationLine2: string;
  distance: string;
  driveTime: string;
  bestTime: string;
  image: string;
  imageAlt: string;
  description: string;
}

const NEARBY_SPOTS: readonly NearbySpot[] = [
  {
    id: "chauli-ki-jali",
    title: "Chauli Ki Jali",
    locationLine1: "Mukteshwar Ridge,",
    locationLine2: "Uttarakhand",
    distance: "6 km",
    driveTime: "15 mins",
    bestTime: "Sep – Nov, sunset",
    image: "/img/chauli-ki-jali-v2.jpg",
    imageAlt:
      "Jagged rocky cliff formations at Chauli Ki Jali in Mukteshwar overlooking the misty Kumaon valley",
    description:
      "A sheer rocky cliff just behind Mukteshwar Dham, marked by natural lattice-like perforations. High above the Kumaon valley, it opens onto sweeping views of the snow-clad peaks and quiet sunset light.",
  },
  {
    id: "mukteshwar-temple",
    title: "Mukteshwar Dham",
    locationLine1: "Shiva Ridge,",
    locationLine2: "Nainital District",
    distance: "6 km",
    driveTime: "15 mins",
    bestTime: "Mar – Jun, morning",
    image: "/img/mukteshwar-temple-v2.jpg",
    imageAlt:
      "The stone-walled Mukteshwar Dham Shiva temple with its red canopy roof framed by pine trees against a clear sky",
    description:
      "The 350-year-old hilltop Shiva shrine that gives the town its name. Reached by stone steps through deodar trees, the courtyard carries brass bells and open views across the forested valleys.",
  },
  {
    id: "bhalu-gaad",
    title: "Bhalu Gaad Falls",
    locationLine1: "Dhari Forest Trail,",
    locationLine2: "Kumaon Hills",
    distance: "12 km",
    driveTime: "25 mins",
    bestTime: "Oct – Jun, daytime",
    image: "/img/bhalu-gaad-waterfall-v2.jpg",
    imageAlt:
      "The horseshoe rocky cliff and cascading stream of Bhalu Gaad Waterfall dropping into a clear pool",
    description:
      "A perennial 60-foot waterfall tucked inside an oak and rhododendron gorge. After a short walk along quiet woodland paths, it tumbles into a clear pebble pool lined with mossy stone.",
  },
  {
    id: "sitla-village",
    title: "Sitla & Chandi Mati",
    locationLine1: "Sargakhet Belt,",
    locationLine2: "Kumaon Valley",
    distance: "8 km",
    driveTime: "15 mins",
    bestTime: "Mar – Nov, morning",
    image: "/img/cafe-chandi-mati-v2.jpg",
    imageAlt:
      "The sunlit front veranda of Café Chandi Mati with mud-plaster Kumaoni walls, stone pillars, and outdoor tables",
    description:
      "Narrow village paths wind past pine woods, old bungalows, and terraced apple orchards, ending with slow-cooked Kumaoni plates and ginger tea at Café Chandi Mati.",
  },
] as const;

/**
 * EXPLORE SECTION 2: Nearby Spots
 * 4 separate full-width editorial split cards (~1.5 cards per viewport height).
 */
export function NearbySpotsSection() {
  return (
    <section
      id="nearby-spots"
      aria-label="Nearby Spots Around Mukteshwar"
      className="scroll-mt-20 py-12 md:py-16 bg-wire-bg"
    >
      <div className="wire-container space-y-8 md:space-y-10">
        <div className="space-y-5">
          <div className="space-y-1">
            <RevealFade delay={0.04} y={10}>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#8c8a84]">
                Around Mukteshwar
              </p>
            </RevealFade>
            <h2 className="font-sans font-semibold text-2xl sm:text-3xl tracking-[-0.03em] text-wire-ink">
              <RevealLine delay={0.1}>
                Nearby{" "}
                <em className="font-cormorant italic font-normal text-[1.22em] tracking-[-0.01em] text-[#6d675d]">
                  spots
                </em>
              </RevealLine>
            </h2>
          </div>
          <HairlineRule delay={0.16} />
        </div>

        <div className="flex flex-col gap-6 md:gap-8">
          {NEARBY_SPOTS.map((spot) => (
            <article
              key={spot.id}
              className="grid grid-cols-1 lg:grid-cols-12 bg-wire-surface border border-wire-border/80 overflow-hidden lg:h-[62vh] lg:min-h-[480px] lg:max-h-[620px]"
            >
              {/* Left (Longer Photo Column) */}
              <EditorialImageReveal
                delay={0.06}
                className="lg:col-span-7 aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-full bg-wire-slot"
              >
                <Image
                  src={spot.image}
                  alt={spot.imageAlt}
                  fill
                  quality={85}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </EditorialImageReveal>

              {/* Right (Minimal Editorial Text Panel) */}
              <div className="lg:col-span-5 flex flex-col justify-between bg-wire-surface px-5 sm:px-11 lg:px-12 xl:px-14 py-7 sm:py-11 lg:py-14 gap-5 sm:gap-12">
                <h3 className="font-cormorant font-medium text-3xl sm:text-4xl xl:text-[3.1rem] leading-[1.06] tracking-[-0.02em] text-wire-ink">
                  <RevealLine delay={0.12}>{spot.title}</RevealLine>
                  <RevealLine delay={0.2} className="italic font-normal text-[#6d675d]">
                    {spot.locationLine1}
                  </RevealLine>
                  <RevealLine delay={0.26} className="italic font-normal text-[#6d675d]">
                    {spot.locationLine2}
                  </RevealLine>
                </h3>

                <RevealFade delay={0.32} y={12} className="space-y-4 max-w-[38ch]">
                  <p className="text-[10.5px] font-sans tabular-nums uppercase tracking-[0.12em] text-[#8c8a84]">
                    {spot.distance} &middot; {spot.driveTime} &middot; Best:{" "}
                    {spot.bestTime}
                  </p>
                  <p className="font-sans text-[14.5px] leading-[1.72] text-[#3a3834]">
                    {spot.description}
                  </p>
                </RevealFade>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
