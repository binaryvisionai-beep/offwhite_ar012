import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Reveal } from "../Reveal";
import { ScriptLabel } from "@/components/luxury/ScriptLabel";
import { LuxButton } from "@/components/luxury/LuxButton";
import { SIGNATURE_DISHES } from "@/lib/site-data";
import { IMG } from "@/lib/images";
import { EASE_LUXURY } from "@/lib/motion";

export function Dishes() {
  const [active, setActive] = useState(0);
  const dish = SIGNATURE_DISHES[active];
  const dishImg = IMG[dish.img as keyof typeof IMG];

  const prev = () => setActive((i) => (i === 0 ? SIGNATURE_DISHES.length - 1 : i - 1));
  const next = () => setActive((i) => (i === SIGNATURE_DISHES.length - 1 ? 0 : i + 1));

  return (
    <section id="culinary" className="bg-[var(--cream)] section-pad relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(184,138,82,0.06)_0%,transparent_50%)] pointer-events-none" />

      <div className="mx-auto max-w-[1400px] px-6 lg:px-12 relative">
        <Reveal className="text-center mb-16">
          <ScriptLabel>The Culinary Gallery</ScriptLabel>
          <h2 className="mt-4 heading-section text-[clamp(2rem,3.8vw,3.4rem)]">Art on a Plate</h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <Reveal variant="scale">
            <div className="relative lux-card">
              <span className="chef-badge absolute top-6 left-6 z-10">Chef&apos;s Signature</span>
              <div className="lux-image-frame gold-glow overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={dish.name}
                    src={dishImg}
                    alt={dish.name}
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.85, ease: EASE_LUXURY }}
                    className="w-full h-[380px] sm:h-[460px] lg:h-[540px] object-cover"
                  />
                </AnimatePresence>
              </div>
            </div>
          </Reveal>

          <Reveal variant="slide-right" delay={0.1}>
            <AnimatePresence mode="wait">
              <motion.div
                key={dish.name}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.6, ease: EASE_LUXURY }}
              >
                <p className="label-eyebrow">Featured Dish</p>
                <h3 className="mt-4 heading-section text-[clamp(2.2rem,3.5vw,3rem)]">{dish.name}</h3>
                <p className="mt-3 text-[var(--gold)] text-xl font-light tracking-wide">{dish.price}</p>
                <p className="mt-5 text-[var(--ink-muted)] text-[17px] font-light italic leading-[1.9]">{dish.notes}</p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 flex items-center gap-4">
              <button onClick={prev} aria-label="Previous dish" data-cursor="hover" className="lux-btn lux-btn-outline !p-3 !px-3">
                <ChevronLeft size={20} />
              </button>
              <button onClick={next} aria-label="Next dish" data-cursor="hover" className="lux-btn lux-btn-outline !p-3 !px-3">
                <ChevronRight size={20} />
              </button>
              <div className="flex gap-2 ml-2">
                {SIGNATURE_DISHES.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    aria-label={`Go to dish ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      i === active ? "w-8 bg-[var(--gold)]" : "w-1.5 bg-[var(--border)] hover:bg-[var(--gold)]/50"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="mt-10 flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
              {SIGNATURE_DISHES.map((d, i) => (
                <button
                  key={d.name}
                  onClick={() => setActive(i)}
                  data-cursor="hover"
                  className={`shrink-0 w-24 h-28 overflow-hidden lux-card transition-all duration-500 ${
                    i === active ? "ring-2 ring-[var(--gold)] opacity-100 scale-105" : "opacity-45 hover:opacity-80"
                  }`}
                >
                  <img src={IMG[d.img as keyof typeof IMG]} alt={d.name} className="h-full w-full object-cover lux-card-img" />
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-16 text-center">
          <LuxButton to="/menu" variant="outline">Explore Full Menu</LuxButton>
        </Reveal>
      </div>
    </section>
  );
}
