import { LuxButton } from "@/components/luxury/LuxButton";
import { SITE } from "@/lib/site-data";

export function HomeCtaStrip() {
  return (
    <section className="bg-[var(--cream)]/90 border-y border-[var(--border)]/45 py-6 sm:py-7">
      <div className="mx-auto flex max-w-[900px] flex-wrap items-center justify-center gap-4 px-6">
        <LuxButton to="/level-5" variant="outline" className="lux-btn-compact">
          Book Level 5 Event
        </LuxButton>
        <LuxButton href={`https://wa.me/${SITE.whatsapp}`} external variant="outline" className="lux-btn-compact">
          WhatsApp Us
        </LuxButton>
      </div>
    </section>
  );
}
