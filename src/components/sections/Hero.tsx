import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, Play } from "lucide-react";
import { SITE } from "@/lib/site-data";
import { IMG } from "@/lib/images";
import { LuxButton } from "@/components/luxury/LuxButton";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { EASE_LUXURY } from "@/lib/motion";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : ["0%", "22%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : ["0%", "12%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section id="hero" ref={ref} className="relative min-h-[100svh] w-full overflow-hidden">
      <motion.div style={{ y: imgY }} className="absolute inset-0 will-change-transform">
        <motion.div
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease: EASE_LUXURY }}
          className="absolute inset-0"
        >
          <img
            src={IMG.hero}
            alt="The Off White restaurant interior"
            className="h-full w-full object-cover"
            width={1920}
            height={1280}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-black/65" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(212,184,150,0.12)_0%,transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(43,33,24,0.3)_100%)]" />
        </motion.div>
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity }}
        className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-6 pt-20 lg:pt-8 text-center text-white"
      >
        <motion.p
          initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.6, duration: 1, ease: EASE_LUXURY }}
          className="text-[11px] uppercase tracking-[0.36em] font-light text-white/80"
        >
          South Goa&apos;s Finest Dining &amp; Events Destination
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.85, duration: 1.2, ease: EASE_LUXURY }}
          className="mt-8 heading-display text-[clamp(2.8rem,7vw,5.8rem)] max-w-5xl text-white"
        >
          {SITE.tagline.split(". ").map((line, i) => (
            <span key={i} className="block">
              {line}{i === 0 ? "." : ""}
            </span>
          ))}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.15, duration: 0.9 }}
          className="mt-6 max-w-xl text-[16px] font-light text-white/75 leading-[2]"
        >
          Level 4 Fine Dining &amp; Bar · Level 5 Events Venue
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.35, duration: 0.9, ease: EASE_LUXURY }}
          className="mt-12 flex flex-wrap items-center justify-center gap-5"
        >
          <LuxButton to="/reservations" variant="gold">Reserve a Table</LuxButton>
          <LuxButton to="/menu" variant="ghost-light">Explore Experiences</LuxButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-8"
        >
          <LuxButton to="/level-5" variant="ghost" className="!text-white/70 !tracking-[0.22em] hover:!text-white border-b border-white/25 !px-0 !py-1 !bg-transparent">
            Book Level 5 Event
          </LuxButton>
          <LuxButton href={`https://wa.me/${SITE.whatsapp}`} external variant="ghost" className="!text-white/70 !tracking-[0.22em] hover:!text-white border-b border-white/25 !px-0 !py-1 !bg-transparent">
            WhatsApp Us
          </LuxButton>
        </motion.div>
      </motion.div>

      <motion.a
        href="#story"
        data-cursor="hover"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 2, duration: 2.8, repeat: Infinity, repeatType: "loop" }}
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-3 text-white/70"
      >
        <span className="text-[10px] uppercase tracking-[0.32em] font-light">Scroll</span>
        <ChevronDown size={18} strokeWidth={1.2} />
      </motion.a>

      <motion.a
        href="#story"
        data-cursor="hover"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.9 }}
        className="absolute bottom-10 right-10 z-10 hidden xl:flex items-center gap-3 text-white/75 hover:text-white transition-colors duration-500"
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 backdrop-blur-sm">
          <Play size={14} fill="currentColor" />
        </span>
        <span className="text-[10px] uppercase tracking-[0.28em] font-light">Watch Our Story</span>
      </motion.a>
    </section>
  );
}
