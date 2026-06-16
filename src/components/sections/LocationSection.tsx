import { Reveal } from "../Reveal";
import { ScriptLabel } from "@/components/luxury/ScriptLabel";
import { TornDivider } from "@/components/luxury/TornDivider";
import { LuxButton } from "@/components/luxury/LuxButton";
import { SITE, AMENITIES } from "@/lib/site-data";
import { MapPin, Phone, Mail, Clock, Car, ArrowUpDown, Accessibility, Utensils } from "lucide-react";

const AMENITY_ICONS = [Car, ArrowUpDown, Accessibility, Utensils];

export function LocationSection() {
  return (
    <section id="location" className="bg-[var(--cream)] section-pad relative">
      <TornDivider color="var(--footer-bg)" className="absolute bottom-0 left-0 rotate-180" />

      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <Reveal className="text-center mb-16">
          <ScriptLabel>Journey to Off White</ScriptLabel>
          <h2 className="mt-4 heading-section text-[clamp(2rem,3.8vw,3.4rem)]">Find Us in South Goa</h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
          <Reveal variant="slide-left" className="lg:col-span-4 space-y-10">
            {[
              { icon: MapPin, title: "Address", content: <>{SITE.address.line1}<br />{SITE.address.line2}<br />{SITE.address.city}</> },
              {
                icon: Phone,
                title: "Contact",
                content: (
                  <>
                    <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="block hover:text-[var(--cocoa)] transition-colors">{SITE.phone}</a>
                    <a href={`mailto:${SITE.email}`} className="block mt-1 hover:text-[var(--cocoa)] transition-colors">{SITE.email}</a>
                  </>
                ),
              },
              {
                icon: Clock,
                title: "Hours",
                content: (
                  <>
                    Mon – Thu · <span className="text-[var(--ink)]">{SITE.hours.weekday}</span><br />
                    Fri – Sun · <span className="text-[var(--ink)]">{SITE.hours.weekend}</span>
                  </>
                ),
              },
            ].map((block) => (
              <div key={block.title} className="flex items-start gap-5 group">
                <div className="w-12 h-12 shrink-0 flex items-center justify-center rounded-full border border-[var(--gold)]/25 text-[var(--gold)] transition-all duration-500 group-hover:border-[var(--gold)] group-hover:shadow-[0_0_24px_rgba(184,138,82,0.2)]">
                  <block.icon size={20} strokeWidth={1.2} />
                </div>
                <div>
                  <h3 className="text-lg text-[var(--ink)] font-normal">{block.title}</h3>
                  <p className="mt-2 text-[var(--ink-muted)] font-light text-[15px] leading-[1.9]">{block.content}</p>
                </div>
              </div>
            ))}

            <LuxButton href={SITE.mapsUrl} external variant="outline">
              Get Directions
            </LuxButton>
          </Reveal>

          <Reveal variant="mask" delay={0.1} className="lg:col-span-5">
            <div className="lux-image-frame gold-glow h-full min-h-[360px] border border-[var(--border)]/50">
              <iframe
                title="The Off White location"
                src={SITE.mapsEmbed}
                className="h-full w-full min-h-[360px] lg:min-h-[480px] grayscale-[20%] contrast-[1.05]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

          <Reveal variant="slide-right" delay={0.15} className="lg:col-span-3">
            <h3 className="text-lg text-[var(--ink)] font-normal mb-8">Amenities</h3>
            <div className="space-y-6">
              {AMENITIES.map((label, i) => {
                const Icon = AMENITY_ICONS[i];
                return (
                  <div key={label} className="flex items-center gap-4 text-[var(--ink-muted)] font-light group" data-cursor="hover">
                    <div className="w-11 h-11 flex items-center justify-center rounded-full border border-[var(--border)] text-[var(--gold)] transition-all duration-500 group-hover:border-[var(--gold)]">
                      <Icon size={18} strokeWidth={1.2} />
                    </div>
                    {label}
                  </div>
                );
              })}
            </div>

            <LuxButton to="/contact" variant="ghost" className="!mt-10 !px-0 !text-[var(--cocoa)] border-b border-[var(--cocoa)]/30 !bg-transparent hover:!bg-transparent">
              <Mail size={14} className="mr-2" /> Contact Us
            </LuxButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
