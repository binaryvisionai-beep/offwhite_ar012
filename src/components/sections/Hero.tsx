import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { SITE } from "@/lib/site-data";
import { HERO_SLIDES } from "@/lib/images";
import { LuxButton } from "@/components/luxury/LuxButton";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { EASE_LUXURY } from "@/lib/motion";

const SLIDE_MS = 5500;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : ["0%", "22%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : ["0%", "12%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (reduced || paused) return;
    const id = window.setInterval(next, SLIDE_MS);
    return () => window.clearInterval(id);
  }, [reduced, paused, next]);

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-[100svh] h-[100svh] w-full overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <motion.div style={{ y: imgY }} className="absolute inset-0 will-change-transform">
        <AnimatePresence mode="wait">
          <motion.img
            key={index}
            src={HERO_SLIDES[index]}
            alt="The Off White restaurant"
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: EASE_LUXURY }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity }}
        className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-6 pt-[6.5rem] sm:pt-[7rem] text-center"
      >
        <div className="hero-content-panel max-w-2xl px-6 py-8 sm:px-10 sm:py-10">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1, ease: EASE_LUXURY }}
            className="text-[11px] uppercase tracking-[0.36em] font-light text-[var(--cocoa)]"
          >
            South Goa&apos;s Finest Dining &amp; Events Destination
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 1.1, ease: EASE_LUXURY }}
            className="mt-6 heading-display text-[clamp(2.4rem,6vw,4.8rem)] text-[var(--ink)] hero-legibility"
          >
            {SITE.tagline.split(". ").map((line, i) => (
              <span key={i} className="block">
                {line}{i === 0 ? "." : ""}
              </span>
            ))}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.9, ease: EASE_LUXURY }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            <LuxButton to="/reservations" variant="gold">Reserve a Table</LuxButton>
            <LuxButton to="/menu" variant="outline">Explore Menu</LuxButton>
          </motion.div>
        </div>
      </motion.div>

      <motion.a
        href="#story"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 1.5, duration: 2.8, repeat: Infinity, repeatType: "loop" }}
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-3 text-[var(--ink-muted)] hero-legibility"
      >
        <span className="text-[10px] uppercase tracking-[0.32em] font-light">Scroll</span>
        <ChevronDown size={18} strokeWidth={1.2} />
      </motion.a>

      <div className="absolute bottom-10 right-6 z-10 hidden sm:flex gap-2">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === index ? "w-7 bg-[var(--gold)]" : "w-1.5 bg-[var(--ink-muted)]/40 hover:bg-[var(--gold)]/60"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
