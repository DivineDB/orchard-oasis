import Link from "next/link";

/**
 * HOME SECTION 7: Final Inquiry Banner
 * Calm editorial closing banner with WhatsApp and Inquiry CTAs.
 */
export function FinalInquiryBanner() {
  return (
    <section className="py-14 sm:py-16 md:py-20 bg-[#FAF7F2] border-b border-wire-border/70">
      <div className="wire-container flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="space-y-2.5 max-w-xl">
          <p className="text-[10.5px] uppercase tracking-[0.2em] text-[#8c8a84]">
            Plan Your Stay
          </p>
          <h2 className="font-cormorant font-medium text-3xl sm:text-4xl leading-[1.08] tracking-[-0.015em] text-wire-ink">
            Come slow down in the{" "}
            <em className="italic font-normal text-[#6d675d]">Kumaon hills.</em>
          </h2>
          <p className="font-sans text-[14.5px] leading-[1.7] text-[#4e4941]">
            Share your preferred dates and we will reply with availability and
            seasonal rates.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <a
            href="https://wa.me/917454806930"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-[48px] px-7 rounded-full bg-transparent text-wire-ink border border-wire-ink/45 text-[11px] uppercase tracking-[0.18em] font-medium hover:border-wire-ink transition-colors"
          >
            WhatsApp
          </a>
          <Link
            href="/inquire"
            className="inline-flex items-center justify-center min-h-[48px] px-7 rounded-full bg-wire-ink text-wire-surface border border-wire-ink text-[11px] uppercase tracking-[0.18em] font-medium hover:opacity-85 transition-opacity"
          >
            Send Inquiry
          </Link>
        </div>
      </div>
    </section>
  );
}
