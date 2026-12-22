const FAQ_ITEMS = [
  {
    id: "faq-meals",
    question: "How do meals work at the homestay?",
    answer:
      "Fresh home-cooked Kumaoni and North Indian meals are prepared daily by our resident cooks, Pawan and Rakesh. Just let us know your preferences ahead of arrival.",
  },
  {
    id: "faq-wifi",
    question: "Is Wi-Fi available for remote work?",
    answer:
      "Yes, we have reliable Wi-Fi across the property along with peaceful indoor and veranda spaces suited for quiet workdays.",
  },
  {
    id: "faq-heaters",
    question: "Are room heaters provided in winter?",
    answer:
      "Room heaters and warm layered blankets are available during the colder months so the stone rooms stay comfortable through chilly Mukteshwar nights.",
  },
  {
    id: "faq-cabs-parking",
    question: "What about parking and local cabs?",
    answer:
      "We can help arrange trusted local taxis for pickups from Kathgodam, Pantnagar, or day trips around Mukteshwar. Share your arrival time when you inquire.",
  },
  {
    id: "faq-checkin",
    question: "What are check-in and check-out times?",
    answer:
      "Standard check-in is from 1:00 PM and check-out is by 11:00 AM. Early arrivals or late departures can usually be accommodated with prior notice.",
  },
] as const;

/**
 * INQUIRE SECTION 3: Minimal Editorial FAQ
 */
export function MiniFaqSection() {
  return (
    <section
      aria-labelledby="faq-heading"
      className="border-t border-wire-border/70 py-14 sm:py-16 lg:py-20"
    >
      <div className="wire-container">
        <div className="mx-auto max-w-[960px] space-y-8">
          <h2
            id="faq-heading"
            className="font-editorial font-normal text-2xl sm:text-3xl tracking-[-0.015em] text-wire-ink"
          >
            Common <em className="italic">questions</em>
          </h2>

          <div className="border-t border-wire-ink/20">
            {FAQ_ITEMS.map((item) => (
              <details
                key={item.id}
                className="group border-b border-wire-ink/20"
              >
                <summary className="list-none cursor-pointer flex items-center justify-between gap-4 py-5 text-[15px] font-editorial text-wire-ink">
                  <span>{item.question}</span>
                  <span
                    aria-hidden="true"
                    className="text-wire-muted font-mono text-sm shrink-0 group-open:hidden"
                  >
                    +
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-wire-muted font-mono text-sm shrink-0 hidden group-open:inline"
                  >
                    −
                  </span>
                </summary>
                <p className="pb-5 max-w-[62ch] font-editorial text-[14px] leading-[1.65] text-[#45433e]">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
