import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { SITE } from "@/lib/site-data";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — The Off White Bar & Grill" },
      { name: "description", content: "Privacy policy for The Off White Bar & Grill, South Goa." },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <section className="bg-[var(--cream)] section-pad">
      <div className="mx-auto max-w-[800px] px-6 lg:px-10">
        <Reveal>
          <p className="label-eyebrow">Legal</p>
          <h1 className="mt-4 heading-section text-[clamp(2rem,4vw,3rem)]">Privacy Policy</h1>
          <p className="mt-6 text-[var(--ink-muted)] font-light leading-[1.9]">
            The Off White Bar &amp; Grill (&quot;we&quot;, &quot;us&quot;) respects your privacy. This policy explains how we collect and use personal information when you visit our website or dine with us.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-12 space-y-8 text-[var(--ink-muted)] font-light leading-[1.9]">
          <div>
            <h2 className="text-xl text-[var(--ink)]">Information we collect</h2>
            <p className="mt-3">Name, phone number, email, reservation details, and messages you submit through our contact or booking forms.</p>
          </div>
          <div>
            <h2 className="text-xl text-[var(--ink)]">How we use it</h2>
            <p className="mt-3">To confirm reservations, respond to enquiries, improve our service, and send updates you have opted into.</p>
          </div>
          <div>
            <h2 className="text-xl text-[var(--ink)]">Contact</h2>
            <p className="mt-3">
              Questions? Email{" "}
              <a href={`mailto:${SITE.email}`} className="text-[var(--cocoa)] border-b border-[var(--cocoa)]/30">{SITE.email}</a>.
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
