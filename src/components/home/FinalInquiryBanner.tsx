import Link from "next/link";

/**
 * HOME SECTION 7: Final Inquiry Banner
 * Full-width section with headline slot + 2 buttons ("WhatsApp" and "Send Inquiry").
 */
export function FinalInquiryBanner() {
  return (
    <section className="py-12 md:py-16 bg-wire-surface border-b border-wire-border">
      <div className="wire-container flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <h2 className="text-xl sm:text-2xl font-semibold text-wire-ink">
            [Final Inquiry Banner Headline]
          </h2>
          <p className="text-sm sm:text-base text-wire-muted">
            [Short 1-line note on checking dates and availability.]
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <a
            href="https://wa.me/917454806930"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 bg-wire-surface text-wire-ink border border-wire-border text-sm font-medium hover:border-wire-ink"
          >
            WhatsApp
          </a>
          <Link
            href="/inquire"
            className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 bg-wire-ink text-wire-surface border border-wire-ink text-sm font-medium"
          >
            Send Inquiry
          </Link>
        </div>
      </div>
    </section>
  );
}

