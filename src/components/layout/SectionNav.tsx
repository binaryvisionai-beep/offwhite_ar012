import { useEffect, useState } from "react";
import { HOME_SECTIONS } from "@/lib/site-data";

export function SectionNav() {
  const [active, setActive] = useState(HOME_SECTIONS[0].id);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    HOME_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { rootMargin: "-42% 0px -42% 0px", threshold: 0 },
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <nav
      aria-label="Page sections"
      className="hidden xl:flex fixed right-8 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-5"
    >
      <div className="absolute right-[5px] top-2 bottom-2 w-px bg-[var(--border)]/60" aria-hidden />
      {HOME_SECTIONS.map(({ id, label }) => {
        const isActive = active === id;
        return (
          <a
            key={id}
            href={`#${id}`}
            data-cursor="hover"
            className="group flex items-center gap-4 transition-all duration-500"
          >
            <span
              className={`text-[10px] uppercase tracking-[0.26em] font-light transition-all duration-500 ${
                isActive ? "text-[var(--cocoa)] opacity-100 translate-x-0" : "text-[var(--ink-muted)] opacity-0 translate-x-2 group-hover:opacity-70 group-hover:translate-x-0"
              }`}
            >
              {label}
            </span>
            <span
              className={`relative z-10 block rounded-full transition-all duration-500 ${
                isActive
                  ? "w-2.5 h-2.5 bg-[var(--gold)] shadow-[0_0_16px_rgba(184,138,82,0.7)]"
                  : "w-2 h-2 bg-[var(--border)] group-hover:bg-[var(--gold)]/60 group-hover:scale-125"
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
}
