import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { Reveal } from "../Reveal";
import { ScriptLabel } from "@/components/luxury/ScriptLabel";
import { TESTIMONIALS } from "@/lib/site-data";
import { EASE_LUXURY } from "@/lib/motion";

export function Testimonials() {
  const [active, setActive] = useState(0);
  const t = TESTIMONIALS[active];

  const prev = () => setActive((i) => (i === 0 ? TESTIMONIALS.length - 1 : i - 1));
  const next = () => setActive((i) => (i === TESTIMONIALS.length - 1 ? 0 : i + 1));

  return (
    <section id="testimonials" className="bg-[var(--cream)] section-pad relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgba(184,138,82,0.06)_0%,transparent_50%)] pointer-events-none" />

      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <Reveal variant="slide-left">
            <ScriptLabel>Loved by Many</ScriptLabel>
            <h2 className="mt-5 heading-section text-[clamp(2rem,3.8vw,3.4rem)]">What Our Guests Say</h2>
            <p className="mt-6 text-[var(--ink-muted)] font-light text-[17px] leading-[1.9] max-w-md">
              Stories from those who have experienced the warmth, flavour, and artistry of The Off White.
            </p>

            <div className="mt-10 flex items-center gap-4">
              <button onClick={prev} aria-label="Previous review" data-cursor="hover" className="lux-btn lux-btn-outline !p-3">
                <ChevronLeft size={18} />
              </button>
              <button onClick={next} aria-label="Next review" data-cursor="hover" className="lux-btn lux-btn-outline !p-3">
                <ChevronRight size={18} />
              </button>
              <div className="flex gap-2 ml-2">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    aria-label={`Review ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      i === active ? "w-8 bg-[var(--gold)]" : "w-1.5 bg-[var(--border)]"
                    }`}
                  />
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal variant="scale" delay={0.1}>
            <div className="relative lux-card bg-[var(--cream-warm)] p-10 lg:p-14 border border-[var(--border)]/40 gold-glow min-h-[320px] flex flex-col justify-center">
              <Quote className="text-[var(--gold)]" size={28} strokeWidth={1} />
              <AnimatePresence mode="wait">
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.6, ease: EASE_LUXURY }}
                >
                  <p className="mt-6 italic text-[var(--ink-muted)] leading-[2] text-[18px] font-light">{t.quote}</p>
                  <p className="mt-8 text-[16px] text-[var(--ink)] font-normal">— {t.name}</p>
                  <div className="mt-4 flex items-center gap-1 text-[var(--gold)]">
                    {Array.from({ length: t.rating }).map((_, k) => (
                      <Star key={k} size={14} fill="currentColor" strokeWidth={0} />
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 hidden lg:grid grid-cols-3 gap-6">
          {TESTIMONIALS.map((r, i) => (
            <button
              key={r.name}
              onClick={() => setActive(i)}
              data-cursor="hover"
              className={`text-left p-6 border transition-all duration-500 ${
                i === active
                  ? "border-[var(--gold)]/50 bg-[var(--cream-warm)] gold-glow"
                  : "border-[var(--border)]/40 bg-transparent hover:border-[var(--gold)]/30"
              }`}
            >
              <p className="text-[14px] italic text-[var(--ink-muted)] font-light line-clamp-3">{r.quote}</p>
              <p className="mt-4 text-[13px] text-[var(--ink)]">— {r.name}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
