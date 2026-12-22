import Image from "next/image";

/**
 * Meet the Family Section
 * Centered editorial magazine-style layout on #FAF7F2 with generous whitespace.
 * - Top: Alternating upright uppercase & lowercase italic serif headline ("MEET THE family")
 * - Middle: Organic pebble-shaped portrait (replace src with family photo when ready)
 * - Bottom: Narrow centered bio paragraph
 */
export function MeetHostSection() {
  return (
    <section
      id="meet-the-family"
      aria-labelledby="meet-family-heading"
      className="w-full bg-[#FAF7F2] pt-20 pb-10 sm:pt-24 sm:pb-12 md:pt-32 md:pb-14 px-6"
    >
      <div className="max-w-2xl mx-auto text-center">
        {/* 1. Headline */}
        <h2
          id="meet-family-heading"
          className="font-editorial font-normal text-[#2B2824] text-3xl sm:text-4xl md:text-5xl leading-[1.1] tracking-[-0.01em]"
        >
          <span className="block uppercase">Meet the</span>
          <span className="block italic lowercase">family</span>
        </h2>

        {/* 2. Organic Pebble-Shaped Center Image */}
        <div
          className="relative mx-auto mt-10 mb-10 sm:mt-12 sm:mb-12 w-56 h-48 sm:w-64 sm:h-52 md:w-72 md:h-56 overflow-hidden"
          style={{
            borderRadius: "52% 48% 46% 54% / 58% 55% 45% 42%",
          }}
        >
          <Image
            src="/img/lane.webp"
            alt="The family at Orchard Oasis Mukteshwar"
            fill
            sizes="(max-width: 640px) 224px, (max-width: 768px) 256px, 288px"
            className="object-cover object-top [filter:contrast(0.95)_sepia(8%)]"
          />
        </div>

        {/* 3. Short Bio */}
        <p className="max-w-sm mx-auto text-[13px] sm:text-[14px] text-[#4A443E] leading-relaxed">
          Whether it&rsquo;s pointing you to the quietest ridge walk or making
          sure evening tea arrives just as the fog rolls in, Vidushi and the
          family keep things simple, unhurried, and genuinely welcoming.
        </p>
      </div>
    </section>
  );
}
