import Image from "next/image";

/**
 * HOME SECTION 2: Intro / The Vibe
 * Minimalist editorial print layout: portrait photo on the left with FIG. 01
 * marker, bottom-aligned justified copy with short hairline rule on the right.
 */
export function IntroVibeSection() {
  return (
    <section
      id="the-vibe"
      aria-label="The Vibe at Orchard Oasis"
      className="bg-[#ece6d8] border-b border-wire-border py-16 sm:py-20 lg:py-28"
    >
      <div className="wire-container">
        <div className="mx-auto max-w-[920px] grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-12 items-end">
          {/* Left: Tall Portrait Photo + tiny rotated FIG. 01 marker */}
          <div className="md:col-span-6 flex items-start gap-2.5">
            <div className="relative flex-1 aspect-[2/3] bg-wire-slot overflow-hidden">
              <Image
                src="/img/lane.webp"
                alt="Evening garden lamps glowing along the stone veranda and orchard path at Orchard Oasis, Mukteshwar"
                fill
                quality={90}
                sizes="(max-width: 768px) 100vw, 420px"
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

          {/* Right: Bottom-aligned justified editorial text */}
          <div className="md:col-span-6 md:pb-1 lg:pl-4 max-w-[38ch]">
            <div
              aria-hidden="true"
              className="w-16 h-[1px] bg-wire-ink/75 mb-5"
            />
            <div className="space-y-3 text-[13.5px] sm:text-[14px] font-medium leading-[1.52] text-[#1f1e1b] text-justify hyphens-auto">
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
    </section>
  );
}
