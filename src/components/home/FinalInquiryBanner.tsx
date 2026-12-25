import { ArrowRight, ArrowUpRight, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const STARS = [0, 1, 2, 3, 4] as const;

interface FinalInquiryBannerProps {
  backgroundImage?: string;
  objectPositionClass?: string;
}

/**
 * HOME / STAY: Final Inquiry Banner
 * Full-bleed atmospheric mountain backdrop with left editorial CTA
 * and a floating white guest review card (no avatar image).
 */
export function FinalInquiryBanner({
  backgroundImage = "/img/stay/cta-sunset-clouds.webp",
  objectPositionClass = "object-[center_48%]",
}: FinalInquiryBannerProps = {}) {
  return (
    <section
      aria-label="Plan Your Stay"
      className="relative overflow-hidden border-t border-wire-border/70 bg-[#9aaab8]"
    >
      {/* Atmospheric Mountain Backdrop */}
      <div aria-hidden="true" className="absolute inset-0">
        <Image
          src={backgroundImage}
          alt=""
          fill
          quality={85}
          sizes="100vw"
          className={`object-cover ${objectPositionClass}`}
        />
        {/* Soft gradient scrim for effortless text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a2229]/72 via-[#1f2931]/46 to-[#1a2229]/24" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a2229]/45 via-transparent to-[#1a2229]/12" />
      </div>

      {/* Content */}
      <div className="relative z-10 wire-container py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Eyebrow Badge, Headline, Copy, Buttons */}
          <div className="lg:col-span-6 space-y-5 max-w-xl">
            <span className="inline-flex items-center px-3 py-1 bg-[#faf8f5]/92 text-wire-ink text-[10px] font-mono uppercase tracking-[0.2em] font-medium">
              Plan Your Stay
            </span>

            <h2 className="font-cormorant font-medium text-[2.45rem] sm:text-5xl lg:text-[3.45rem] leading-[1.03] tracking-[-0.02em] text-[#faf8f5]">
              Come slow down in the{" "}
              <em className="italic font-normal text-[#e9e2d6]">
                Kumaon hills.
              </em>
            </h2>

            <p className="font-editorial text-[15px] sm:text-[16px] leading-[1.68] text-[#f2eee7]/90 max-w-[44ch]">
              Share your preferred dates and we will reply personally with
              availability, room suggestions, and seasonal rates.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2 w-full sm:w-auto">
              <Link
                href="/inquire"
                className="group inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 bg-[#faf8f5] text-wire-ink border border-[#faf8f5] text-[10.5px] uppercase tracking-[0.2em] font-medium hover:bg-[#efe9de] hover:border-[#efe9de] transition-colors duration-300"
              >
                <span>Send Inquiry</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <a
                href="https://wa.me/917454806930"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 bg-[#141311]/25 backdrop-blur-sm text-[#faf8f5] border border-[#faf8f5]/55 text-[10.5px] uppercase tracking-[0.2em] font-medium hover:bg-[#faf8f5]/15 hover:border-[#faf8f5] transition-colors duration-300"
              >
                <span>WhatsApp</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right: Floating White Guest Review Card (no avatar image) */}
          <div className="lg:col-span-6 lg:flex lg:justify-end">
            <article className="w-full max-w-[500px] bg-[#ffffff]/96 backdrop-blur-md border border-white/80 shadow-[0_24px_60px_-24px_rgba(16,20,24,0.38)] p-6 sm:p-9 space-y-5 sm:space-y-6">
              <blockquote className="font-hand text-[23px] sm:text-[29px] leading-[1.3] sm:leading-[1.28] text-[#1c1b19]">
                &ldquo;The atmosphere at Orchard Oasis Homestay is extremely
                peaceful, clean, and relaxing. It feels like staying at a
                loved one&rsquo;s home.&rdquo;
              </blockquote>

              <div className="flex flex-wrap items-end justify-between gap-4 border-t border-wire-border/60 pt-5">
                <div className="space-y-0.5">
                  <p className="font-sans text-[13.5px] font-medium text-[#1c1b19]">
                    Deepanshu Pandey
                  </p>
                  <p className="font-sans text-[12px] text-[#7c766c]">
                    Verified Google Review &middot; Mukteshwar
                  </p>
                </div>

                <div
                  className="flex items-center gap-0.5 text-[#d4a017]"
                  aria-label="Rated 5 out of 5 stars"
                >
                  {STARS.map((star) => (
                    <Star
                      key={star}
                      className="h-4 w-4 fill-current stroke-none"
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
