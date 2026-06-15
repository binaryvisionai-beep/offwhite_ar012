import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Eyebrow } from "@/components/Eyebrow";
import archway from "@/assets/space-archway.jpg";
import bar from "@/assets/space-bar.jpg";
import mural from "@/assets/space-mural.jpg";
import dining from "@/assets/space-dining.jpg";
import niche from "@/assets/niche.jpg";
import storyArch from "@/assets/story-arch.jpg";
import seabass from "@/assets/dish-seabass.jpg";
import octopus from "@/assets/dish-octopus.jpg";
import ravioli from "@/assets/dish-ravioli.jpg";
import spritz from "@/assets/dish-spritz.jpg";
import hero from "@/assets/hero.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — The Off White" },
      { name: "description", content: "A visual diary of light, plates and quiet corners at The Off White." },
      { property: "og:title", content: "Gallery — The Off White" },
      { property: "og:description", content: "A visual diary." },
    ],
  }),
  component: GalleryPage,
});

type Cat = "All" | "Space" | "Dishes" | "Details";

const items: { src: string; cat: Exclude<Cat, "All">; label: string; tall?: boolean }[] = [
  { src: hero, cat: "Space", label: "Hero archway", tall: true },
  { src: seabass, cat: "Dishes", label: "Sea bass" },
  { src: archway, cat: "Space", label: "Archway corner" },
  { src: spritz, cat: "Dishes", label: "Off White spritz", tall: true },
  { src: bar, cat: "Space", label: "The bar" },
  { src: niche, cat: "Details", label: "The niche" },
  { src: ravioli, cat: "Dishes", label: "Truffle ravioli" },
  { src: mural, cat: "Space", label: "Mural seating", tall: true },
  { src: octopus, cat: "Dishes", label: "Grilled octopus" },
  { src: dining, cat: "Space", label: "Sunlit dining" },
  { src: storyArch, cat: "Details", label: "Mediterranean arch", tall: true },
];

function GalleryPage() {
  const [cat, setCat] = useState<Cat>("All");
  const [open, setOpen] = useState<string | null>(null);
  const filtered = cat === "All" ? items : items.filter((i) => i.cat === cat);

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title={<>A visual diary,<br />season by season.</>}
        description="Photographs from our rooms, our plates and the moments in between."
        image={mural}
        crumb="Gallery"
      />

      <section className="bg-[var(--cream)] py-20 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <Reveal className="text-center">
            <Eyebrow>Browse</Eyebrow>
            <h2 className="mt-4 text-[clamp(1.8rem,3vw,2.6rem)] text-[var(--ink)]">Choose a chapter</h2>
          </Reveal>

          <div className="mt-10 flex flex-wrap justify-center gap-2 sm:gap-3">
            {(["All", "Space", "Dishes", "Details"] as Cat[]).map((c) => {
              const isActive = cat === c;
              return (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  className={`relative px-5 sm:px-7 py-3 text-[11px] uppercase tracking-[0.24em] font-semibold transition-colors ${
                    isActive ? "text-[var(--cream)]" : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {isActive && (
                    <motion.span layoutId="gallery-pill" className="absolute inset-0 bg-[var(--cocoa)] rounded-sm" transition={{ type: "spring", stiffness: 300, damping: 30 }} />
                  )}
                  <span className="relative">{c}</span>
                </button>
              );
            })}
          </div>

          {/* Masonry */}
          <div className="mt-12 columns-1 sm:columns-2 lg:columns-3 gap-5 [column-fill:_balance]">
            <AnimatePresence>
              {filtered.map((it) => (
                <motion.button
                  key={it.src + it.label}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setOpen(it.src)}
                  className="group mb-5 block w-full break-inside-avoid overflow-hidden rounded-sm cursor-zoom-in"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={it.src}
                      alt={it.label}
                      loading="lazy"
                      className={`w-full object-cover transition-transform duration-[1.2s] group-hover:scale-[1.06] ${it.tall ? "aspect-[3/4]" : "aspect-[4/3]"}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute bottom-4 left-4 right-4 text-white text-[11px] uppercase tracking-[0.24em] translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                      {it.label}
                    </div>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setOpen(null)}
          >
            <button
              aria-label="Close"
              className="absolute top-5 right-5 text-white/90 hover:text-white p-2"
              onClick={() => setOpen(null)}
            >
              <X size={28} />
            </button>
            <motion.img
              key={open}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.97, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              src={open}
              alt=""
              className="max-h-[90vh] max-w-[92vw] object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
