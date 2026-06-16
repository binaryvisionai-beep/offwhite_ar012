import { Reveal } from "../Reveal";
import { ScriptLabel } from "@/components/luxury/ScriptLabel";
import { TornDivider } from "@/components/luxury/TornDivider";
import { LuxButton } from "@/components/luxury/LuxButton";
import { IMG } from "@/lib/images";
import { SIGNATURE_EXPERIENCES } from "@/lib/site-data";

export function Story() {
  return (
    <section id="story" className="relative bg-[var(--cream-warm)] section-pad overflow-hidden bg-linen">
      <TornDivider color="var(--beige)" flip className="absolute top-0 left-0" />

      <svg className="absolute right-0 top-1/3 w-[480px] opacity-[0.05] hidden xl:block pointer-events-none" viewBox="0 0 200 400" fill="none" aria-hidden>
        <path d="M100 380 C90 280 95 180 100 20" stroke="#2B2118" strokeWidth="0.8" />
        {Array.from({ length: 16 }).map((_, i) => (
          <g key={i}>
            <path d={`M100 ${340 - i * 20} C 75 ${330 - i * 20}, 45 ${325 - i * 20}, 25 ${320 - i * 20}`} stroke="#2B2118" strokeWidth="0.6" />
            <path d={`M100 ${340 - i * 20} C 125 ${330 - i * 20}, 155 ${325 - i * 20}, 175 ${320 - i * 20}`} stroke="#2B2118" strokeWidth="0.6" />
          </g>
        ))}
      </svg>

      <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal variant="slide-left" className="lg:col-span-5 lg:order-1 order-2">
            <ScriptLabel className="text-[var(--cocoa)]">Our Story</ScriptLabel>
            <h2 className="mt-6 heading-section text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.12]">
              Crafted with Passion.
              <br />
              Curated for You.
            </h2>
            <p className="mt-8 text-[var(--ink-muted)] leading-[2] max-w-md font-light text-[17px]">
              Nestled in the heart of South Goa, The Off White Bar &amp; Grill is a sanctuary of refined indulgence.
              Founded by Mrs. Arati Menon and led by Executive Chef Santosh Kumar, we celebrate award-winning global
              cuisine in an artistic ambience unlike anywhere else in Margao.
            </p>
            <LuxButton to="/about" variant="outline" className="mt-10">
              Discover Our Journey
            </LuxButton>
          </Reveal>

          <Reveal variant="mask" delay={0.15} className="lg:col-span-7 lg:order-2 order-1">
            <div className="relative">
              <div className="lux-image-frame torn-edge-left gold-glow">
                <img
                  src={IMG.story}
                  alt="The Off White dining experience"
                  className="w-full h-[400px] sm:h-[500px] lg:h-[580px] object-cover lux-card-img"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 hidden lg:block w-48 h-56 lux-image-frame opacity-90">
                <img src={IMG.arch} alt="" className="h-full w-full object-cover" loading="lazy" />
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal variant="fade-up" delay={0.2} className="mt-32 max-w-3xl mx-auto text-center">
          <h3 className="heading-section text-[clamp(1.9rem,3.2vw,2.8rem)]">Signature Experiences</h3>
          <div className="mt-4 mx-auto h-px w-16 bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent" />
          <ul className="mt-12 space-y-5 text-left inline-block">
            {SIGNATURE_EXPERIENCES.map((item, i) => (
              <li
                key={item}
                className="flex items-start gap-5 text-[17px] text-[var(--ink-muted)] font-light group"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <span className="mt-3 h-px w-8 bg-[var(--gold)]/60 group-hover:w-12 transition-all duration-500 shrink-0" />
                <span className="group-hover:text-[var(--ink)] transition-colors duration-500">{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
