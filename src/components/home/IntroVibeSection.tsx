import Image from "next/image";
import {
  FallingOrchardLeaves,
  OrchardScrollReveal,
} from "@/components/home/OrchardScrollReveal";

/**
 * HOME SECTION 2: Orchard Story / The Vibe
 * Minimalist editorial print layout on warm cream (#FAF7F2): portrait dusk
 * photo on the left (z-10) with subtle rotated FIG. 01 marker, un-hyphenated
 * story copy column (z-20), sumi-e orchard tree anchored flush to the bottom
 * edge (z-0), and a dedicated falling-leaves overlay passing in front of
 * everything (z-30).
 */
export function IntroVibeSection() {
  return (
    <section
      id="the-vibe"
      aria-label="The Vibe at Orchard Oasis"
      className="relative overflow-hidden bg-[#FAF7F2] border-b border-wire-border pt-16 pb-20 sm:pt-20 sm:pb-24 lg:py-28"
    >
      {/* Background layer: sumi-e botanical orchard tree */}
      <OrchardScrollReveal />

      <div className="relative wire-container">
        <div className="mx-auto max-w-[960px] grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-10 lg:gap-12 items-end">
          {/* 1. Left: Tall Portrait Photo + subtle rotated FIG. 01 marker (z-10) */}
          <div className="relative z-10 md:col-span-6 flex items-start gap-2.5">
            <div className="relative flex-1 aspect-[2/3] bg-wire-slot overflow-hidden">
              <Image
                src="/img/lane.webp"
                alt="Evening garden lamps glowing along the stone veranda and orchard path at Orchard Oasis, Mukteshwar"
                fill
                quality={90}
                sizes="(max-width: 768px) 100vw, 430px"
                className="object-cover"
              />
            </div>
            <span
              aria-hidden="true"
              className="hidden sm:inline-block font-mono text-[9px] tracking-[0.2em] uppercase text-wire-muted select-none pt-1"
              style={{
                writingMode: "vertical-rl",
                transform: "rotate(180deg)",
              }}
            >
              Fig. 01
            </span>
          </div>

          {/* 2. Right: Bottom-aligned editorial story copy (z-20) */}
          <div className="relative z-20 md:col-span-6 md:pb-1 lg:pl-2 max-w-[360px]">
            <div
              aria-hidden="true"
              className="w-14 h-[1px] bg-[#3E3832]/50 mb-6"
            />
            <div className="space-y-4 text-[14px] sm:text-[14.5px] font-normal leading-relaxed text-[#252320] text-left hyphens-none">
              <p>
                Orchard Oasis is a quiet stone homestay tucked on a forested
                ridge in Mukteshwar, shaped around the slow rhythm of the
                Kumaon hills.
              </p>
              <p>
                Days begin early here—mist drifting across the valley, kettle
                tea on the veranda, and sunlight filtering through apple, plum,
                and peach trees just outside the door. Nothing asks you to
                hurry; the house is built for unhurried reading, long hillside
                walks, and afternoons spent listening to the wind in the pines.
              </p>
              <p>
                By dusk, garden lamps flicker along the stone walls and dinner
                arrives warm from the kitchen. Whether you stay for a weekend
                or a week, it feels less like a hotel and more like a calm
                mountain home you were already invited into.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Foreground layer: drifting sage & dry leaves passing in front of photo & copy */}
      <FallingOrchardLeaves />
    </section>
  );
}
