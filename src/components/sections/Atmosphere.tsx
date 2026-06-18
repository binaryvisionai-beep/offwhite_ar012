import { Lamp, Palette, Globe, Music2, Play } from "lucide-react";import { Reveal, StaggerReveal, StaggerItem } from "../Reveal";
import { ScriptLabel } from "@/components/luxury/ScriptLabel";
import { ParallaxImage } from "@/components/luxury/ParallaxImage";
import { LuxButton } from "@/components/luxury/LuxButton";
import { ATMOSPHERE } from "@/lib/site-data";
import { IMG, UI } from "@/lib/images";

const ICONS = { lantern: Lamp, interior: Palette, flavour: Globe, music: Music2 } as const;

export function Atmosphere() {
  return (
    <section id="atmosphere" className="bg-section-unified section-pad">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-start">
          <div>
            <Reveal variant="slide-left">
              <ScriptLabel>The Off White Atmosphere</ScriptLabel>
              <h2 className="mt-5 heading-section text-[clamp(2rem,3.8vw,3.4rem)]">
                Every Detail,
                <br />
                Considered
              </h2>
            </Reveal>

            <StaggerReveal className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {ATMOSPHERE.map((item) => {
                const Icon = ICONS[item.icon as keyof typeof ICONS];
                return (
                  <StaggerItem key={item.label}>
                    <div className="atmosphere-card group" data-cursor="hover">
                      <div className="atmosphere-card__body">
                        <div className="w-14 h-14 flex items-center justify-center rounded-full border border-[var(--gold)]/30 text-[var(--gold)] transition-all duration-700 group-hover:border-[var(--gold)] group-hover:shadow-[0_0_32px_rgba(184,138,82,0.25)] group-hover:scale-105">
                          <Icon size={22} strokeWidth={1.2} />
                        </div>
                        <h3 className="mt-5 text-lg text-[var(--ink)] font-normal">{item.label}</h3>
                        <p className="mt-2 text-[14px] text-[var(--ink)]/80 font-light leading-[1.85]">{item.desc}</p>
                      </div>
                      <img src={UI.atmosphereCardBorder} alt="" className="atmosphere-card__border" aria-hidden />
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerReveal>
          </div>

          <Reveal variant="mask" delay={0.15}>
            <ParallaxImage
              src={IMG.atmosphere}
              alt="The Off White evening atmosphere"
              className="aspect-[4/5] lg:aspect-[3/4] min-h-[400px] gold-glow"
              speed={0.15}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <LuxButton to="/gallery" variant="outline">
                  <Play size={14} fill="currentColor" className="mr-2" /> Feel the Atmosphere
                </LuxButton>
              </div>
            </ParallaxImage>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
