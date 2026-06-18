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
      <img src={UI.emblem} alt="" className="level-emblem-img-inner" />
    </div>
  );
}

export function Levels() {
  return (
    <section id="levels" className="bg-section-unified section-pad">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">        <Reveal className="text-center mb-16">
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
                <div className="absolute inset-x-0 bottom-0 h-[58%] level-caption-scrim pointer-events-none" />

                <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-12 level-caption-text transform transition-transform duration-700 group-hover:translate-y-[-4px]">
                  <p className="text-[11px] uppercase tracking-[0.32em] text-[var(--champagne)] font-medium">{level.title}</p>
                  <h3 className="mt-3 heading-section text-[clamp(1.9rem,3vw,2.6rem)] text-white font-normal">{level.subtitle}</h3>
                  <p className="mt-4 text-[15px] font-normal text-white/95 max-w-sm leading-[1.9]">{level.desc}</p>
                  <span className="mt-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-white/90 group-hover:text-white transition-all duration-500">
                    View Details <span className="h-px w-8 bg-white/70" />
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
