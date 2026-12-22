import { InquiryForm } from "@/components/inquire/InquiryForm";
import { DirectContactPanel } from "@/components/inquire/DirectContactPanel";
import { GettingHereSection } from "@/components/inquire/GettingHereSection";
import { MiniFaqSection } from "@/components/inquire/MiniFaqSection";

export default function InquirePage() {
  return (
    <>
      <section className="border-b border-wire-border py-10 md:py-14">
        <div className="wire-container space-y-3 max-w-3xl">
          <p className="text-xs uppercase tracking-wider text-wire-muted font-semibold">
            [Page: Contact &amp; Inquire]
          </p>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-wire-ink">
            [Contact &amp; Inquire]
          </h1>
          <p className="text-base text-wire-muted">
            [1-line intro for booking inquiries and direct contact.]
          </p>
        </div>
      </section>

      {/* 2-Column Main Layout (stacked on mobile) */}
      <section className="border-b border-wire-border py-10 md:py-14">
        <div className="wire-container grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <InquiryForm />
          </div>
          <div className="lg:col-span-5">
            <DirectContactPanel />
          </div>
        </div>
      </section>

      <GettingHereSection />
      <MiniFaqSection />
    </>
  );
}

