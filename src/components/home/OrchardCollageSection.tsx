import Image from "next/image";

/**
 * Hand-drawn curved arrow SVGs in warm charcoal ink matching the editorial collage.
 */
function ArrowDownRight({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 42 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3 4 C16 3, 27 8, 33 22"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M27 19 L33.5 23 L35 15.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowUpRight({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M6 27 C4 16, 8 8, 17 5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M11 3 L18 4.5 L14 11"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowDownCurve({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 38"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M14 2 C22 10, 20 22, 12 33"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M8.5 26.5 L11.5 34 L18 30"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Editorial Photo Collage with handwritten annotations and hand-drawn curved arrows.
 * Placed directly beneath "Meet the family" on #FAF7F2.
 */
export function OrchardCollageSection() {
  return (
    <section
      aria-label="Life around Orchard Oasis collage"
      className="w-full bg-[#FAF7F2] pt-6 pb-20 md:pt-10 md:pb-28 border-b border-wire-border overflow-x-clip"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Desktop Editorial Asymmetric Collage (lg+) */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-5 items-start">
          {/* Column 1: Left vertical stack */}
          <div className="col-span-3 flex flex-col gap-5 pt-10">
            <div className="flex items-end gap-2 pl-4 -mb-2 text-[#4A443E]">
              <span className="font-hand text-[22px] leading-none -rotate-3">
                stone cottage
              </span>
              <ArrowDownRight className="w-9 h-6 -mb-1 shrink-0" />
            </div>

            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-none">
              <Image
                src="/img/hero-day.webp"
                alt="Pre-independence stone cottage at Orchard Oasis"
                fill
                sizes="24vw"
                className="object-cover [filter:contrast(0.96)_sepia(6%)]"
              />
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-none">
              <Image
                src="/img/room3.webp"
                alt="Warm timber room interior"
                fill
                sizes="24vw"
                className="object-cover [filter:contrast(0.96)_sepia(6%)]"
              />
            </div>
          </div>

          {/* Column 2: Center wide landscape + 2 staggered photos beneath */}
          <div className="col-span-5 flex flex-col gap-5">
            {/* Top Wide Landscape */}
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-none">
              <Image
                src="/img/valley.webp"
                alt="Kumaon valley view from the orchard"
                fill
                sizes="40vw"
                className="object-cover [filter:contrast(0.96)_sepia(6%)]"
              />
            </div>

            {/* Lower Split: Porch + Tall Room */}
            <div className="grid grid-cols-12 gap-5 items-start">
              <div className="col-span-5 flex flex-col gap-3">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-none">
                  <Image
                    src="/img/porch.webp"
                    alt="Quiet verandah for morning tea"
                    fill
                    sizes="18vw"
                    className="object-cover [filter:contrast(0.96)_sepia(6%)]"
                  />
                </div>
                <div className="flex items-start gap-1.5 pl-1 text-[#4A443E]">
                  <ArrowUpRight className="w-7 h-7 -mt-2 shrink-0" />
                  <span className="font-hand text-[22px] leading-[1.05] -rotate-2">
                    morning tea
                    <br />
                    verandah
                  </span>
                </div>
              </div>

              <div className="col-span-7 flex flex-col gap-2">
                <div className="flex items-end justify-end gap-2 pr-2 text-[#4A443E]">
                  <span className="font-hand text-[21px] leading-[1.05] text-right -rotate-2">
                    sunlit rooms &amp;
                    <br />
                    orchard air
                  </span>
                  <ArrowDownRight className="w-8 h-6 -mb-1 shrink-0" />
                </div>
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-none">
                  <Image
                    src="/img/room1.webp"
                    alt="Sunlit bedroom with valley views"
                    fill
                    sizes="22vw"
                    className="object-cover [filter:contrast(0.96)_sepia(6%)]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Column 3: Right stack with inset monochrome photo */}
          <div className="col-span-4 flex flex-col gap-5">
            <div className="flex items-end justify-end gap-2 pr-4 -mb-1 text-[#4A443E]">
              <span className="font-hand text-[21px] leading-[1.05] text-right -rotate-2">
                quiet mornings,
                <br />
                fresh mountain air
              </span>
              <ArrowDownCurve className="w-6 h-8 -mb-2 shrink-0" />
            </div>

            <div className="grid grid-cols-12 gap-5 items-end">
              <div className="col-span-8 relative aspect-[4/5] w-full overflow-hidden rounded-none">
                <Image
                  src="/img/room2.webp"
                  alt="Cozy rustic bedroom corner"
                  fill
                  sizes="22vw"
                  className="object-cover [filter:contrast(0.96)_sepia(6%)]"
                />
              </div>

              {/* Monochrome small inset photo */}
              <div className="col-span-4 relative aspect-square w-full overflow-hidden rounded-none">
                <Image
                  src="/img/snow.webp"
                  alt="Winter light in Mukteshwar"
                  fill
                  sizes="12vw"
                  className="object-cover grayscale contrast-95"
                />
              </div>
            </div>

            <div className="grid grid-cols-12 gap-5 items-start">
              <div className="col-span-4 flex flex-col gap-2">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-none">
                  <Image
                    src="/img/lane.webp"
                    alt="Stone walkway through the orchard"
                    fill
                    sizes="12vw"
                    className="object-cover [filter:contrast(0.96)_sepia(6%)]"
                  />
                </div>
                <span className="font-hand text-[20px] leading-none text-[#4A443E] rotate-1">
                  orchard walk
                </span>
              </div>

              <div className="col-span-8 flex flex-col gap-2">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-none">
                  <Image
                    src="/img/room4.webp"
                    alt="Evening warmth inside the cottage"
                    fill
                    sizes="22vw"
                    className="object-cover [filter:contrast(0.96)_sepia(6%)]"
                  />
                </div>
                <div className="flex items-start justify-between px-1 text-[#4A443E]">
                  <span className="font-hand text-[20px] leading-none -rotate-1">
                    slow evenings
                  </span>
                  <ArrowUpRight className="w-6 h-6 -mt-3 -scale-x-100 shrink-0" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile / Tablet Clean 2-Column Collage (< lg) */}
        <div className="lg:hidden space-y-5">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-none">
            <Image
              src="/img/valley.webp"
              alt="Kumaon valley view from the orchard"
              fill
              sizes="100vw"
              className="object-cover [filter:contrast(0.96)_sepia(6%)]"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 items-start">
            <div className="space-y-2">
              <span className="block font-hand text-[19px] leading-none text-[#4A443E] -rotate-1">
                stone cottage ↓
              </span>
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-none">
                <Image
                  src="/img/hero-day.webp"
                  alt="Pre-independence stone cottage at Orchard Oasis"
                  fill
                  sizes="50vw"
                  className="object-cover [filter:contrast(0.96)_sepia(6%)]"
                />
              </div>
            </div>

            <div className="space-y-2 pt-5">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-none">
                <Image
                  src="/img/porch.webp"
                  alt="Quiet verandah for morning tea"
                  fill
                  sizes="50vw"
                  className="object-cover [filter:contrast(0.96)_sepia(6%)]"
                />
              </div>
              <span className="block font-hand text-[19px] leading-none text-[#4A443E] text-right rotate-1">
                ↑ morning tea verandah
              </span>
            </div>

            <div className="space-y-2">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-none">
                <Image
                  src="/img/room1.webp"
                  alt="Sunlit bedroom with valley views"
                  fill
                  sizes="50vw"
                  className="object-cover [filter:contrast(0.96)_sepia(6%)]"
                />
              </div>
              <span className="block font-hand text-[18px] leading-none text-[#4A443E]">
                sunlit rooms &amp; orchard air
              </span>
            </div>

            <div className="space-y-2">
              <span className="block font-hand text-[18px] leading-none text-[#4A443E] text-right">
                quiet winters ↓
              </span>
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-none">
                <Image
                  src="/img/snow.webp"
                  alt="Winter light in Mukteshwar"
                  fill
                  sizes="50vw"
                  className="object-cover grayscale contrast-95"
                />
              </div>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-none">
              <Image
                src="/img/room2.webp"
                alt="Cozy rustic bedroom corner"
                fill
                sizes="50vw"
                className="object-cover [filter:contrast(0.96)_sepia(6%)]"
              />
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-none">
              <Image
                src="/img/room4.webp"
                alt="Evening warmth inside the cottage"
                fill
                sizes="50vw"
                className="object-cover [filter:contrast(0.96)_sepia(6%)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

