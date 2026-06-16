import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { GALLERY, IMG } from "@/lib/images";
import { EASE_LUXURY } from "@/lib/motion";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — The Off White Bar & Grill" },
      { name: "description", content: "Food, drinks, interiors, Level 4 dining, and Level 5 events at The Off White, South Goa." },
    ],
  }),
  component: GalleryPage,
});

type Cat = "All" | "Food" | "Interiors" | "Level 4" | "Level 5";

const CATS: Cat[] = ["All", "Food", "Interiors", "Level 4", "Level 5"];

function GalleryPage() {
  const [cat, setCat] = useState<Cat>("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const filtered = cat === "All" ? [...GALLERY] : GALLERY.filter((i) => i.cat === cat);
  const open = openIndex !== null ? filtered[openIndex] : null;

  const goNext = useCallback(() => {
    if (openIndex === null) return;
    setOpenIndex((openIndex + 1) % filtered.length);
  }, [openIndex, filtered.length]);

  const goPrev = useCallback(() => {
    if (openIndex === null) return;
    setOpenIndex((openIndex - 1 + filtered.length) % filtered.length);
  }, [openIndex, filtered.length]);

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenIndex(null);
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openIndex, goNext, goPrev]);

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title={<>A Visual Journey<br />Through Off White</>}
        description="Food & drinks, interiors & ambience, Level 4 fine dining, and Level 5 celebrations."
        image={IMG.mural}
        crumb="Gallery"
      />

      <section className="bg-[var(--cream)] section-pad">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
          <Reveal className="flex flex-wrap justify-center gap-3 mb-14">
            {CATS.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                data-cursor="hover"
                className={`lux-btn !px-6 !py-2.5 !text-[10px] !tracking-[0.26em] ${
                  cat === c ? "lux-btn-gold" : "lux-btn-outline !border-[var(--border)] !text-[var(--ink-muted)] hover:!border-[var(--gold)]"
                }`}
              >
                {c}
              </button>
            ))}
          </Reveal>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {filtered.map((item, i) => (
              <Reveal key={item.label + i} delay={(i % 6) * 0.06} variant="fade-up">
                <button
                  onClick={() => setOpenIndex(i)}
                  data-cursor="hover"
                  className="group lux-card block w-full break-inside-avoid mb-5 text-left"
                >
                  <div className="lux-image-frame overflow-hidden">
                    <img
                      src={item.src}
                      alt={item.label}
                      className="w-full object-cover lux-card-img"
                      loading="lazy"
                    />
                  </div>
                  <div className="py-4 px-1">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-[var(--gold)]">{item.cat}</p>
                    <p className="mt-1 text-[var(--ink)] font-light group-hover:text-[var(--cocoa)] transition-colors duration-400">{item.label}</p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {open && openIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[100] bg-[var(--charcoal-warm)]/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setOpenIndex(null)}
            role="dialog"
            aria-modal
            aria-label="Image lightbox"
          >
            <button
              aria-label="Close"
              data-cursor="hover"
              className="absolute top-6 right-6 z-10 text-white/70 hover:text-white transition-colors p-2"
              onClick={() => setOpenIndex(null)}
            >
              <X size={28} strokeWidth={1.2} />
            </button>

            <button
              aria-label="Previous image"
              data-cursor="hover"
              className="absolute left-4 lg:left-8 z-10 lux-btn lux-btn-ghost-light !p-3 hidden sm:flex"
              onClick={(e) => { e.stopPropagation(); goPrev(); }}
            >
              <ChevronLeft size={24} />
            </button>

            <button
              aria-label="Next image"
              data-cursor="hover"
              className="absolute right-4 lg:right-8 z-10 lux-btn lux-btn-ghost-light !p-3 hidden sm:flex"
              onClick={(e) => { e.stopPropagation(); goNext(); }}
            >
              <ChevronRight size={24} />
            </button>

            <motion.figure
              key={open.src}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.5, ease: EASE_LUXURY }}
              className="max-h-[85vh] max-w-[90vw]"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={open.src} alt={open.label} className="max-h-[78vh] max-w-[90vw] object-contain gold-glow" />
              <figcaption className="mt-4 text-center text-white/80 font-light">
                <span className="text-[10px] uppercase tracking-[0.28em] text-[var(--gold-light)]">{open.cat}</span>
                <p className="mt-1 text-lg">{open.label}</p>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
