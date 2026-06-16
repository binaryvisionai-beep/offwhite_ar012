import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { SITE } from "@/lib/site-data";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — The Off White Bar & Grill" },
      { name: "description", content: "Terms and conditions for The Off White Bar & Grill, South Goa." },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <section className="bg-[var(--cream)] section-pad">
      <div className="mx-auto max-w-[800px] px-6 lg:px-10">
        <Reveal>
          <p className="label-eyebrow">Legal</p>
          <h1 className="mt-4 heading-section text-[clamp(2rem,4vw,3rem)]">Terms &amp; Conditions</h1>
          <p className="mt-6 text-[var(--ink-muted)] font-light leading-[1.9]">
            By using our website and services, you agree to the following terms governing reservations, events, and dining at The Off White.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-12 space-y-8 text-[var(--ink-muted)] font-light leading-[1.9]">
          <div>
            <h2 className="text-xl text-[var(--ink)]">Reservations</h2>
            <p className="mt-3">Tables are held for 15 minutes past the booked time. Cancellations for groups of 6+ require 24 hours notice.</p>
          </div>
          <div>
            <h2 className="text-xl text-[var(--ink)]">Events (Level 5)</h2>
            <p className="mt-3">Event bookings require a confirmed guest count and signed agreement. Deposits are non-refundable within 7 days of the event date.</p>
          </div>
          <div>
            <h2 className="text-xl text-[var(--ink)]">Dress code</h2>
            <p className="mt-3">Level 4 requests smart-casual attire. We reserve the right to refuse entry where dress code is not met.</p>
          </div>
          <div>
            <h2 className="text-xl text-[var(--ink)]">Contact</h2>
            <p className="mt-3">
              Enquiries:{" "}
              <a href={`mailto:${SITE.email}`} className="text-[var(--cocoa)] border-b border-[var(--cocoa)]/30">{SITE.email}</a>
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="mt-14">
          <Link to="/" className="btn-outline">Back to Home</Link>
        </Reveal>
      </div>
    </section>
  );
}
