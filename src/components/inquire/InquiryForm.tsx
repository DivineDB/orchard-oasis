"use client";

import { useState, type FormEvent } from "react";

/**
 * INQUIRE SECTION 1 (Right): Minimal Underline Editorial Inquiry Form
 */
export function InquiryForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="space-y-8">
      <h2
        id="inquiry-form-heading"
        className="font-editorial font-normal text-[30px] sm:text-[34px] leading-[1.15] tracking-[-0.015em] text-wire-ink"
      >
        Get <em className="italic">in</em> touch
      </h2>

      <form
        aria-labelledby="inquiry-form-heading"
        onSubmit={handleSubmit}
        className="space-y-7"
      >
        <div>
          <label
            htmlFor="inquiry-name"
            className="block text-[10px] uppercase tracking-[0.18em] text-[#7c7972] mb-1.5"
          >
            Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="inquiry-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className="w-full bg-transparent border-0 border-b border-wire-ink/45 rounded-none px-0 py-2 text-[15px] font-editorial text-wire-ink focus:outline-none focus:border-wire-ink transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="inquiry-email"
            className="block text-[10px] uppercase tracking-[0.18em] text-[#7c7972] mb-1.5"
          >
            E-mail <span aria-hidden="true">*</span>
          </label>
          <input
            id="inquiry-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="w-full bg-transparent border-0 border-b border-wire-ink/45 rounded-none px-0 py-2 text-[15px] font-editorial text-wire-ink focus:outline-none focus:border-wire-ink transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="inquiry-dates"
            className="block text-[10px] uppercase tracking-[0.18em] text-[#7c7972] mb-1.5"
          >
            Preferred Dates &amp; Guests
          </label>
          <input
            id="inquiry-dates"
            name="dates"
            type="text"
            className="w-full bg-transparent border-0 border-b border-wire-ink/45 rounded-none px-0 py-2 text-[15px] font-editorial text-wire-ink focus:outline-none focus:border-wire-ink transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="inquiry-message"
            className="block text-[10px] uppercase tracking-[0.18em] text-[#7c7972] mb-1.5"
          >
            Message
          </label>
          <textarea
            id="inquiry-message"
            name="message"
            rows={3}
            className="w-full bg-transparent border-0 border-b border-wire-ink/45 rounded-none px-0 py-2 text-[15px] font-editorial text-wire-ink resize-none focus:outline-none focus:border-wire-ink transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="inquiry-source"
            className="block text-[10px] uppercase tracking-[0.18em] text-[#7c7972] mb-1.5"
          >
            How did you find us?
          </label>
          <input
            id="inquiry-source"
            name="source"
            type="text"
            className="w-full bg-transparent border-0 border-b border-wire-ink/45 rounded-none px-0 py-2 text-[15px] font-editorial text-wire-ink focus:outline-none focus:border-wire-ink transition-colors"
          />
        </div>

        <div className="pt-2">
          <button
            type="submit"
            className="w-full h-11 rounded-full border border-wire-ink/65 bg-transparent text-wire-ink text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-wire-ink hover:text-[#f8f6f2] transition-colors cursor-pointer"
          >
            Send
          </button>
        </div>

        {submitted && (
          <p
            role="status"
            aria-live="polite"
            className="pt-2 font-editorial text-[14px] text-[#3a3834] border-t border-wire-border"
          >
            Thank you—your inquiry has been noted. We&apos;ll get back to you
            shortly at your email address.
          </p>
        )}
      </form>
    </div>
  );
}
