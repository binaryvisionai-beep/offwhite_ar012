import { Link } from "@tanstack/react-router";
import { Reveal } from "../Reveal";
import { ScriptLabel } from "@/components/luxury/ScriptLabel";
import { IMG, UI } from "@/lib/images";

const levels = [
  {
    title: "Level 4",
    subtitle: "Fine Dining & Bar",
    desc: "Refined global cuisine, crafted cocktails, and intimate ambience with breathtaking views.",
    img: IMG.level4,
    to: "/level-4" as const,
  },
  {
    title: "Level 5",
    subtitle: "Events & Parties",
    desc: "Double-ceiling venue for up to 50 guests — birthdays, corporate events, themed nights & more.",
    img: IMG.level5,
    to: "/level-5" as const,
  },
];

function LevelEmblem() {
  return (
    <div className="level-emblem level-emblem-img" aria-hidden>
      <img src={UI.emblem} alt="" className="level-emblem-img-inner h-full w-full object-contain" />
    </div>
  );
}

export function Levels() {
  return (
    <section id="levels" className="bg-[var(--cream)] section-pad relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(184,138,82,0.05)_0%,transparent_60%)] pointer-events-none" />

      <div className="mx-auto max-w-[1400px] px-6 lg:px-12 relative">
        <Reveal className="text-center mb-16">
          <ScriptLabel>Two Distinct Experiences</ScriptLabel>
          <h2 className="mt-4 heading-section text-[clamp(2rem,3.8vw,3.4rem)]">Level 4 &amp; Level 5</h2>
        </Reveal>

        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-0">
          <LevelEmblem />

          {levels.map((level, i) => (
            <Reveal key={level.title} delay={i * 0.12} variant={i === 0 ? "slide-left" : "slide-right"}>
              <Link
                to={level.to}
                className={`group lux-card block relative overflow-hidden aspect-[4/5] md:aspect-[3/4] ${
                  i === 0 ? "md:rounded-r-none" : "md:rounded-l-none"
                }`}
              >
                <img
                  src={level.img}
                  alt={level.subtitle}
                  className="absolute inset-0 h-full w-full object-cover lux-card-img"
                  loading="lazy"
                />
                <div className="absolute inset-x-0 bottom-0 h-[48%] image-caption-scrim pointer-events-none" />

                <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-12 text-white transform transition-transform duration-700 group-hover:translate-y-[-4px]">
                  <p className="text-[11px] uppercase tracking-[0.32em] text-[var(--champagne)] font-light drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]">{level.title}</p>
                  <h3 className="mt-3 heading-section text-[clamp(1.9rem,3vw,2.6rem)] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]">{level.subtitle}</h3>
                  <p className="mt-4 text-[15px] font-light text-white/90 max-w-sm leading-[1.9] drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">{level.desc}</p>
                  <span className="mt-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] opacity-80 group-hover:opacity-100 transition-all duration-500">
                    View Details <span className="h-px w-8 bg-white/60" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
