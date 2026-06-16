import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ReservationForm } from "@/components/ReservationForm";
import { PAGE_HERO } from "@/lib/images";
import { SITE } from "@/lib/site-data";
import { Phone } from "lucide-react";

export const Route = createFileRoute("/reservations")({
  head: () => ({
    meta: [
      { title: "Reservations — The Off White Bar & Grill" },
      { name: "description", content: "Reserve your table at The Off White. Level 4 fine dining or Level 5 events in South Goa." },
    ],
  }),
  component: ReservationsPage,
});

function ReservationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Reservations"
        title={<>Book Your<br />Experience</>}
        description="Select Level 4 fine dining or Level 5 events. We'll confirm via WhatsApp."
        image={PAGE_HERO.reservations}
        crumb="Reservations"
      />

      <section className="bg-[var(--cream-warm)] py-24 lg:py-32">
        <div className="mx-auto max-w-[800px] px-6 lg:px-10">
          <Reveal className="text-center mb-12">
            <p
              className="text-[clamp(2rem,4vw,3.2rem)] leading-none text-[var(--ink)]"
              style={{ fontFamily: "var(--font-script)" }}
            >
              Reserve An Evening To Remember
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="bg-[var(--cream)] p-8 lg:p-12 border border-[var(--border)]/60 gold-glow">
              <ReservationForm />
            </div>
          </Reveal>

          <Reveal delay={0.2} className="mt-10 text-center">
            <p className="text-[var(--ink-muted)] font-light">Prefer to speak directly?</p>
            <a
              href={`https://wa.me/${SITE.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-[var(--cocoa)] text-[15px] hover:text-[var(--gold)] transition-colors"
            >
              WhatsApp {SITE.phone}
            </a>
            <span className="mx-3 text-[var(--border)]">·</span>
            <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 text-[var(--cocoa)] text-[15px] hover:text-[var(--gold)] transition-colors">
              <Phone size={14} /> Call Us
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
