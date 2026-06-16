import { Link } from "@tanstack/react-router";
import { Reveal } from "../Reveal";
import { ScriptLabel } from "@/components/luxury/ScriptLabel";
import { IMG } from "@/lib/images";

const levels = [
  {
    title: "Level 4",
    subtitle: "Fine Dining & Bar",
    desc: "Refined global cuisine, crafted cocktails, and intimate ambience with breathtaking views.",
    img: IMG.level4,
    to: "/level-4" as const,
    tone: "warm",
  },
  {
    title: "Level 5",
    subtitle: "Events & Parties",
    desc: "Double-ceiling venue for up to 50 guests — birthdays, corporate events, themed nights & more.",
    img: IMG.level5,
    to: "/level-5" as const,
    tone: "cool",
  },
];

function PalmEmblem() {
  return (
    <div className="level-emblem" aria-hidden>
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" className="text-[var(--cream)]">
        <path d="M20 34V18M20 18C20 18 12 14 8 8M20 18C20 18 28 14 32 8M20 22C20 22 14 20 10 14M20 22C20 22 26 20 30 14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="20" cy="34" r="2" fill="currentColor" />
      </svg>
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
          <PalmEmblem />

          {levels.map((level, i) => (
            <Reveal key={level.title} delay={i * 0.12} variant={i === 0 ? "slide-left" : "slide-right"}>
              <Link
                to={level.to}
                data-cursor="hover"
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
                <div
                  className={`absolute inset-0 transition-opacity duration-700 ${
                    level.tone === "warm"
                      ? "bg-gradient-to-t from-black/85 via-amber-950/30 to-transparent group-hover:from-black/90"
                      : "bg-gradient-to-t from-indigo-950/80 via-purple-900/25 to-transparent group-hover:from-indigo-950/90"
                  }`}
                />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[radial-gradient(ellipse_at_center,rgba(212,184,150,0.15)_0%,transparent_70%)]" />

                <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-12 text-white transform transition-transform duration-700 group-hover:translate-y-[-4px]">
                  <p className="text-[11px] uppercase tracking-[0.32em] text-[var(--champagne)] font-light">{level.title}</p>
                  <h3 className="mt-3 heading-section text-[clamp(1.9rem,3vw,2.6rem)] text-white">{level.subtitle}</h3>
                  <p className="mt-4 text-[15px] font-light text-white/75 max-w-sm leading-[1.9]">{level.desc}</p>
                  <span className="mt-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                    Explore <span className="h-px w-8 bg-white/60" />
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
