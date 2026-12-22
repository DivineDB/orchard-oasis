const FAQ_SLOTS = [
  {
    id: "faq-meals",
    question: "[Q1: How do meals work at the homestay?]",
    answer:
      "[A1 placeholder: breakfast, lunch/dinner availability, home-cooked options, advance notice.]",
  },
  {
    id: "faq-wifi",
    question: "[Q2: Is Wi-Fi available for remote work?]",
    answer:
      "[A2 placeholder: Wi-Fi provider, backup/power notes, mobile network coverage.]",
  },
  {
    id: "faq-heaters",
    question: "[Q3: Are room heaters provided in winter?]",
    answer:
      "[A3 placeholder: heater availability, extra blankets, seasonal charges if any.]",
  },
  {
    id: "faq-cabs-parking",
    question: "[Q4: What about parking and local cabs?]",
    answer:
      "[A4 placeholder: parking space on/near property, local taxi arrangements from Kathgodam.]",
  },
  {
    id: "faq-checkin",
    question: "[Q5: What are check-in/check-out times and house rules?]",
    answer:
      "[A5 placeholder: standard timings, quiet hours, pet/smoking policy.]",
  },
] as const;

/**
 * INQUIRE SECTION 3: Mini FAQ
 * Clean native <details>/<summary> accordion with 5 empty Q&A slots.
 */
export function MiniFaqSection() {
  return (
    <section aria-labelledby="faq-heading" className="py-12 md:py-16">
      <div className="wire-container max-w-3xl space-y-6">
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-wider text-wire-muted font-semibold">
            [Section Label: Mini FAQ]
          </p>
          <h2 id="faq-heading" className="text-xl sm:text-2xl font-semibold text-wire-ink">
            [Frequently Asked Questions]
          </h2>
        </div>

        <div className="border-t border-wire-border">
          {FAQ_SLOTS.map((item) => (
            <details
              key={item.id}
              className="group border-b border-wire-border bg-wire-surface"
            >
              <summary className="list-none cursor-pointer flex items-center justify-between gap-4 px-5 py-4 min-h-[48px] text-sm sm:text-base font-medium text-wire-ink">
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className="text-wire-muted font-mono text-base shrink-0 group-open:hidden"
                >
                  +
                </span>
                <span
                  aria-hidden="true"
                  className="text-wire-muted font-mono text-base shrink-0 hidden group-open:inline"
                >
                  −
                </span>
              </summary>
              <div className="px-5 pb-5 pt-1 text-sm text-wire-muted leading-relaxed">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

