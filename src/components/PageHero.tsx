import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { Eyebrow } from "./Eyebrow";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { EASE_LUXURY } from "@/lib/motion";

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  crumb,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  image: string;
  crumb: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative h-[78svh] min-h-[480px] sm:min-h-[540px] lg:min-h-[620px] w-full overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 will-change-transform">
        <motion.div
          initial={{ scale: 1.14 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: EASE_LUXURY }}
          className="absolute inset-0"
        >
          <img src={image} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/35 to-black/70" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(212,184,150,0.1)_0%,transparent_55%)]" />
        </motion.div>
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white"
      >
        <motion.div
          initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.3, duration: 0.8, ease: EASE_LUXURY }}
        >
          <Eyebrow>{eyebrow}</Eyebrow>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 32, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.5, duration: 1, ease: EASE_LUXURY }}
          className="mt-6 heading-display text-[clamp(2.4rem,5.6vw,4.8rem)] max-w-4xl text-white"
        >
          {title}
        </motion.h1>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.8, ease: EASE_LUXURY }}
            className="mt-7 max-w-2xl text-[16px] text-white/80 leading-[1.95] font-light"
          >
            {description}
          </motion.p>
        )}
        <motion.nav
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.32em] text-white/70 flex items-center gap-3"
          aria-label="Breadcrumb"
        >
          <Link to="/" data-cursor="hover" className="hover:text-white transition-colors duration-400">Home</Link>
          <span aria-hidden className="text-[var(--gold-light)]">/</span>
          <span className="text-white">{crumb}</span>
        </motion.nav>
      </motion.div>
    </section>
  );
}
