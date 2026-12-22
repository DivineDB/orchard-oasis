"use client";

import { useState, type FormEvent } from "react";

/**
 * INQUIRE SECTION 1 (Left): Simple Inquiry Form
 * Fields: Name, Phone/Email, Check-in date, Check-out date, Guests,
 * Room preference dropdown, Message, Submit button.
 */
export function InquiryForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="border border-wire-border bg-wire-surface p-6 sm:p-8 space-y-6">
      <div className="space-y-1">
        <h2 id="inquiry-form-heading" className="text-xl font-semibold text-wire-ink">
          [Send an Inquiry]
        </h2>
        <p className="text-sm text-wire-muted">
          [Short 1-line note: share your dates and preferences.]
        </p>
      </div>

      <form
        aria-labelledby="inquiry-form-heading"
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        <div className="space-y-1.5">
          <label
            htmlFor="inquiry-name"
            className="block text-sm font-medium text-wire-ink"
          >
            Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="inquiry-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="[Your full name]"
            className="w-full min-h-[48px] px-3 py-2 text-base bg-wire-bg border border-wire-border text-wire-ink"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="inquiry-contact"
            className="block text-sm font-medium text-wire-ink"
          >
            Phone or Email <span aria-hidden="true">*</span>
          </label>
          <input
            id="inquiry-contact"
            name="contact"
            type="text"
            required
            autoComplete="email"
            placeholder="[Phone number or email address]"
            className="w-full min-h-[48px] px-3 py-2 text-base bg-wire-bg border border-wire-border text-wire-ink"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor="inquiry-checkin"
              className="block text-sm font-medium text-wire-ink"
            >
              Check-in date
            </label>
            <input
              id="inquiry-checkin"
              name="checkIn"
              type="date"
              className="w-full min-h-[48px] px-3 py-2 text-base bg-wire-bg border border-wire-border text-wire-ink"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="inquiry-checkout"
              className="block text-sm font-medium text-wire-ink"
            >
              Check-out date
            </label>
            <input
              id="inquiry-checkout"
              name="checkOut"
              type="date"
              className="w-full min-h-[48px] px-3 py-2 text-base bg-wire-bg border border-wire-border text-wire-ink"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor="inquiry-guests"
              className="block text-sm font-medium text-wire-ink"
            >
              Guests
            </label>
            <input
              id="inquiry-guests"
              name="guests"
              type="text"
              inputMode="numeric"
              placeholder="[e.g., 2 adults, 1 child]"
              className="w-full min-h-[48px] px-3 py-2 text-base bg-wire-bg border border-wire-border text-wire-ink"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="inquiry-room"
              className="block text-sm font-medium text-wire-ink"
            >
              Room preference
            </label>
            <select
              id="inquiry-room"
              name="roomPreference"
              defaultValue=""
              className="w-full min-h-[48px] px-3 py-2 text-base bg-wire-bg border border-wire-border text-wire-ink"
            >
              <option value="">[Select a room / No preference]</option>
              <option value="room-1">[Room 1 Name]</option>
              <option value="room-2">[Room 2 Name]</option>
              <option value="room-3">[Room 3 Name]</option>
              <option value="entire-property">[Entire Property]</option>
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="inquiry-message"
            className="block text-sm font-medium text-wire-ink"
          >
            Message
          </label>
          <textarea
            id="inquiry-message"
            name="message"
            rows={4}
            placeholder="[Any questions, dietary notes, or arrival details]"
            className="w-full p-3 text-base bg-wire-bg border border-wire-border text-wire-ink"
          />
        </div>

        <button
          type="submit"
          className="w-full sm:w-auto min-h-[48px] px-6 py-2.5 bg-wire-ink text-wire-surface border border-wire-ink text-sm font-medium cursor-pointer"
        >
          Submit Inquiry
        </button>

        {submitted && (
          <p
            role="status"
            aria-live="polite"
            className="p-3 border border-wire-border bg-wire-bg text-sm text-wire-ink"
          >
            [Wireframe confirmation: form submission captured locally.]
          </p>
        )}
      </form>
    </div>
  );
}

