import { Reveal, StaggerReveal, StaggerItem } from "../Reveal";
import { ScriptLabel } from "@/components/luxury/ScriptLabel";
import { SITE } from "@/lib/site-data";
import { INSTAGRAM } from "@/lib/images";
import { Instagram } from "lucide-react";

export function LivingWall() {
  return (
    <section id="living-wall" className="bg-[var(--cream-warm)] section-pad bg-paper">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <Reveal className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14">
          <div>
            <ScriptLabel>The Living Wall</ScriptLabel>
            <h2 className="mt-4 heading-section text-[clamp(2rem,3.8vw,3.4rem)]">Follow @offwhitegoa</h2>
          </div>
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="hover"
            className="lux-btn lux-btn-outline !inline-flex items-center gap-2"
          >
            <Instagram size={16} /> View on Instagram
          </a>
        </Reveal>

        <StaggerReveal className="grid grid-cols-2 md:grid-cols-4 gap-3 lg:gap-4">
          {INSTAGRAM.map((src, i) => (
            <StaggerItem key={i}>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hover"
                className="group lux-card block aspect-square overflow-hidden relative"
              >
                <img
                  src={src}
                  alt={`The Off White Instagram ${i + 1}`}
                  className="h-full w-full object-cover lux-card-img"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-[var(--cocoa)]/0 group-hover:bg-[var(--cocoa)]/25 transition-colors duration-700 flex items-center justify-center">
                  <Instagram size={24} className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </a>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
