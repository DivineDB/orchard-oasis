/**
 * INQUIRE SECTION 1 (Right): Direct Contact Panel
 * Prominent WhatsApp button slot, Email (orchardoasismkt@gmail.com),
 * Phone slot, and short note on response time.
 */
export function DirectContactPanel() {
  return (
    <aside className="border border-wire-border bg-wire-surface p-6 sm:p-8 space-y-6">
      <div className="space-y-1">
        <h2 className="text-xl font-semibold text-wire-ink">
          [Direct Contact]
        </h2>
        <p className="text-sm text-wire-muted">
          [Short note on typical response time, e.g., usually replies within a
          few hours.]
        </p>
      </div>

      {/* Prominent WhatsApp Button Slot */}
      <div>
        <a
          href="#whatsapp-placeholder"
          className="inline-flex items-center justify-center w-full min-h-[48px] px-6 py-3 bg-wire-ink text-wire-surface border border-wire-ink text-sm font-medium"
        >
          [WhatsApp Us Directly]
        </a>
      </div>

      <dl className="space-y-4 border-t border-wire-border pt-5 text-sm">
        <div className="space-y-1">
          <dt className="text-xs uppercase tracking-wider text-wire-muted font-semibold">
            Email
          </dt>
          <dd>
            <a
              href="mailto:orchardoasismkt@gmail.com"
              className="text-wire-ink underline underline-offset-4"
            >
              orchardoasismkt@gmail.com
            </a>
          </dd>
        </div>

        <div className="space-y-1">
          <dt className="text-xs uppercase tracking-wider text-wire-muted font-semibold">
            Phone
          </dt>
          <dd className="text-wire-muted">[+91 XXXXX XXXXX — Phone slot]</dd>
        </div>

        <div className="space-y-1">
          <dt className="text-xs uppercase tracking-wider text-wire-muted font-semibold">
            Location
          </dt>
          <dd className="text-wire-muted">
            [Orchard Oasis, Mukteshwar, Nainital, Uttarakhand]
          </dd>
        </div>
      </dl>
    </aside>
  );
}

