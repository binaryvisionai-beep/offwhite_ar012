import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Eyebrow } from "@/components/Eyebrow";
import { Dishes } from "@/components/sections/Dishes";
import { IMG, PAGE_HERO } from "@/lib/images";
const seabass = IMG.dish3;
const octopus = IMG.dish2;
const ravioli = IMG.dish1;
const spritz = IMG.dish4;

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — The Off White" },
      { name: "description", content: "Mediterranean small plates, mains, desserts and crafted cocktails. Explore the full menu at The Off White." },
      { property: "og:title", content: "Menu — The Off White" },
      { property: "og:description", content: "Small plates, mains, desserts and crafted cocktails." },
    ],
  }),
  component: MenuPage,
});

type Item = {
  name: string;
  notes: string;
  price: string;
  image: string;
  blurb: string;
  preparation: string;
  pairing: string;
  allergens: string;
};
type Section = { id: string; label: string; intro: string; items: Item[] };

const SECTIONS: Section[] = [
  {
    id: "starters",
    label: "Starters",
    intro: "Small plates, large gestures.",
    items: [
      {
        name: "Burrata & Heirloom Tomatoes",
        notes: "Aged balsamic · Basil oil · Sea salt",
        price: "₹ 680",
        image: octopus,
        blurb: "Creamy burrata over sun-ripened heirloom tomatoes, finished with basil oil.",
        preparation: "Tomatoes lightly cured in sea salt; burrata torn à la minute and dressed with twelve-year balsamic.",
        pairing: "Vermentino or our Garden Gimlet.",
        allergens: "Dairy",
      },
      {
        name: "Tuna Tartare",
        notes: "Avocado · Yuzu · Sesame tuile",
        price: "₹ 820",
        image: seabass,
        blurb: "Hand-cut yellowfin tartare brightened with yuzu, set on silken avocado.",
        preparation: "Chilled bowl, gentle fold, crisp sesame tuile for crunch.",
        pairing: "Dry Riesling or a Garden Gimlet.",
        allergens: "Fish · Sesame · Soy",
      },
      {
        name: "Truffle Arancini",
        notes: "Wild mushroom · Parmesan · Black truffle",
        price: "₹ 640",
        image: ravioli,
        blurb: "Rich and earthy wild mushroom rice balls, with parmesan and fresh black truffle shaving.",
        preparation: "Risotto cooled overnight, rolled, breaded and fried to a deep gold.",
        pairing: "Aged Chardonnay or a Saffron Negroni.",
        allergens: "Gluten · Dairy · Egg",
      },
      {
        name: "Grilled Octopus",
        notes: "Smoked paprika · Lemon · Chickpea",
        price: "₹ 880",
        image: octopus,
        blurb: "Slow-poached Spanish octopus charred over open flame on warm chickpea.",
        preparation: "Court bouillon for 90 minutes, then a kiss of fire for char.",
        pairing: "Albariño or a Smoked Old Fashioned.",
        allergens: "Mollusc · Legumes",
      },
      {
        name: "Charred Aubergine",
        notes: "Tahini · Pomegranate · Mint",
        price: "₹ 560",
        image: ravioli,
        blurb: "Smoke-kissed aubergine pooled in tahini with pomegranate and torn mint.",
        preparation: "Whole aubergine blackened over flame until silken inside.",
        pairing: "Pet-nat or a Mediterranean Mule.",
        allergens: "Sesame",
      },
    ],
  },
  {
    id: "mains",
    label: "Mains",
    intro: "The heart of the table.",
    items: [
      {
        name: "Herb Crusted Sea Bass",
        notes: "Olive · Fennel · Citrus beurre blanc",
        price: "₹ 1,480",
        image: seabass,
        blurb: "Wild-caught sea bass in a Mediterranean herb crust over braised fennel.",
        preparation: "Pan-seared skin-side down, finished in the wood oven.",
        pairing: "Sancerre or a Garden Gimlet.",
        allergens: "Fish · Dairy",
      },
      {
        name: "Lemon Herb Chicken",
        notes: "Confit garlic · Rosemary jus · Heirloom carrot",
        price: "₹ 980",
        image: ravioli,
        blurb: "Brined free-range chicken, charred over coal with a glossy rosemary jus.",
        preparation: "Overnight brine, slow roast, basted with confit garlic butter.",
        pairing: "Light Pinot Noir or a Smoked Old Fashioned.",
        allergens: "Dairy",
      },
      {
        name: "Seafood Linguine",
        notes: "Prawn · Clam · Calabrian chilli",
        price: "₹ 1,240",
        image: octopus,
        blurb: "Hand-cut linguine tossed with prawns, clams and a whisper of Calabrian heat.",
        preparation: "Pasta finished in shellfish brodo with a splash of white wine.",
        pairing: "Vermentino or a crisp Pilsner.",
        allergens: "Gluten · Shellfish",
      },
      {
        name: "Grilled Lamb Cutlets",
        notes: "Smoked yoghurt · Charred onion · Sumac",
        price: "₹ 1,620",
        image: seabass,
        blurb: "Rosemary-marinated lamb over smoked yoghurt with charred onion and sumac.",
        preparation: "Marinated 24 hours, grilled over coals, rested under herb butter.",
        pairing: "Syrah or a Saffron Negroni.",
        allergens: "Dairy",
      },
      {
        name: "Truffle Ravioli",
        notes: "Wild mushrooms · Parmesan · Truffle oil",
        price: "₹ 1,180",
        image: ravioli,
        blurb: "Hand-folded ravioli with wild mushroom, parmesan and shaved truffle.",
        preparation: "Pasta rolled fresh; dressed in foaming truffle butter.",
        pairing: "Barolo or a Saffron Negroni.",
        allergens: "Gluten · Dairy · Egg",
      },
      {
        name: "Wood-Fired Margherita",
        notes: "San Marzano · Fior di latte · Basil",
        price: "₹ 720",
        image: spritz,
        blurb: "San Marzano, fior di latte and basil — 90 seconds at 480°C.",
        preparation: "48-hour naturally leavened dough, fired in our domed oven.",
        pairing: "Chianti Classico or a Negroni Sbagliato.",
        allergens: "Gluten · Dairy",
      },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    intro: "A quiet ending.",
    items: [
      {
        name: "Tiramisu",
        notes: "Espresso soaked · Mascarpone · Cocoa",
        price: "₹ 520",
        image: ravioli,
        blurb: "Classic tiramisu — espresso, mascarpone, a dusting of cocoa.",
        preparation: "Layered to order; rested gently before serving.",
        pairing: "Vin Santo or an espresso martini.",
        allergens: "Gluten · Dairy · Egg",
      },
      {
        name: "Chocolate Delice",
        notes: "70% Valrhona · Sea salt · Olive oil",
        price: "₹ 540",
        image: spritz,
        blurb: "Silken 70% Valrhona delice with olive oil and a pinch of sea salt.",
        preparation: "Ganache set overnight; finished with fruity olive oil.",
        pairing: "Tawny port or a Smoked Old Fashioned.",
        allergens: "Dairy · Egg",
      },
      {
        name: "Pistachio Semifreddo",
        notes: "Honey · Orange blossom · Pistachio brittle",
        price: "₹ 520",
        image: ravioli,
        blurb: "Frozen pistachio cream with honey, orange blossom and brittle.",
        preparation: "Whipped, folded and set in copper moulds.",
        pairing: "Moscato d'Asti.",
        allergens: "Dairy · Egg · Nuts",
      },
      {
        name: "Lemon Tart",
        notes: "Sicilian lemon · Torched meringue",
        price: "₹ 480",
        image: spritz,
        blurb: "Sicilian lemon curd in a buttery shell under torched meringue.",
        preparation: "Shell blind-baked, curd cooked low and slow.",
        pairing: "Late-harvest Riesling.",
        allergens: "Gluten · Dairy · Egg",
      },
    ],
  },
  {
    id: "cocktails",
    label: "Cocktails",
    intro: "Stirred, not hurried.",
    items: [
      {
        name: "Signature Off White Spritz",
        notes: "Elderflower · Citrus · Prosecco",
        price: "₹ 620",
        image: spritz,
        blurb: "Our house spritz — elderflower, citrus oils, prosecco over slow ice.",
        preparation: "Built over hand-cut ice with fresh citrus expression.",
        pairing: "Aperitif before burrata or octopus.",
        allergens: "Sulphites",
      },
      {
        name: "Saffron Negroni",
        notes: "Gin · Campari · Saffron vermouth",
        price: "₹ 680",
        image: spritz,
        blurb: "Negroni laced with saffron-infused vermouth.",
        preparation: "Stirred 30 seconds over a single cube; orange oil finish.",
        pairing: "Pairs beautifully with the arancini.",
        allergens: "Sulphites",
      },
      {
        name: "Garden Gimlet",
        notes: "Cucumber gin · Lime cordial · Basil",
        price: "₹ 640",
        image: spritz,
        blurb: "Cool cucumber gin shaken with house lime cordial and basil.",
        preparation: "Double-strained; basil leaf slapped for aroma.",
        pairing: "Tartare, crudo, light starters.",
        allergens: "—",
      },
      {
        name: "Smoked Old Fashioned",
        notes: "Bourbon · Cherry · Applewood smoke",
        price: "₹ 720",
        image: spritz,
        blurb: "Bourbon stirred down and finished under an applewood smoke cloche.",
        preparation: "Smoke captured tableside; revealed at the pour.",
        pairing: "Lamb cutlets, delice.",
        allergens: "—",
      },
      {
        name: "Mediterranean Mule",
        notes: "Vodka · Rosemary · Ginger beer",
        price: "₹ 580",
        image: spritz,
        blurb: "Rosemary-infused vodka over crushed ice with sharp ginger beer.",
        preparation: "Rosemary sprig charred to release oils before pouring.",
        pairing: "Pizza, aubergine, anything off the grill.",
        allergens: "—",
      },
    ],
  },
];

function MenuPage() {
  const [active, setActive] = useState(SECTIONS[0].id);
  const [selected, setSelected] = useState<Item | null>(null);
  const [hovered, setHovered] = useState<Item | null>(null);
  const [query, setQuery] = useState("");
  const [diet, setDiet] = useState<"all" | "veg" | "vegan" | "gf">("all");
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const listRef = useRef<HTMLDivElement>(null);
  const section = SECTIONS.find((s) => s.id === active)!;

  const matchesDiet = (item: Item) => {
    if (diet === "all") return true;
    const text = `${item.notes} ${item.allergens}`.toLowerCase();
    if (diet === "gf") return !text.includes("gluten");
    if (diet === "vegan") return text.includes("vegan") || (!text.includes("dairy") && !text.includes("fish") && !text.includes("egg"));
    if (diet === "veg") return !text.includes("fish") && !text.includes("tuna") && !text.includes("octopus") && !text.includes("lamb") && !text.includes("beef");
    return true;
  };

  const visibleItems = section.items.filter((item) => {
    const q = query.trim().toLowerCase();
    const matchesQuery = !q || [item.name, item.notes, item.blurb].some((s) => s.toLowerCase().includes(q));
    return matchesQuery && matchesDiet(item);
  });

  useEffect(() => {
    if (selected) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => { document.body.style.overflow = prev; };
    }
  }, [selected]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleMove = (e: React.MouseEvent) => {
    const rect = listRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <>
      <PageHero
        eyebrow="The Menu"
        title={<>Made slowly,<br />served generously.</>}
        description="A short menu, written by the season. Ask us about today's catch, today's bread, today's mood."
        image={PAGE_HERO.menu}
        crumb="Menu"
      />

      {/* Tabs */}
      <section className="bg-[var(--cream)] pt-20 lg:pt-28">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <Reveal className="text-center">
            <Eyebrow>À la Carte</Eyebrow>
            <h2 className="mt-4 text-[clamp(2rem,3.6vw,3rem)] text-[var(--ink)]">Choose your chapter</h2>
          </Reveal>

          <div className="mt-12 flex flex-wrap justify-center gap-2 sm:gap-3">
            {SECTIONS.map((s) => {
              const isActive = s.id === active;
              return (
                <button
                  key={s.id}
                  onClick={() => { setActive(s.id); setHovered(null); }}
                  className={`relative px-5 sm:px-7 py-3 text-[11px] uppercase tracking-[0.24em] font-semibold transition-colors ${
                    isActive ? "text-[var(--cream)]" : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="menu-pill"
                      className="absolute inset-0 bg-[var(--cocoa)] rounded-sm"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span className="relative">{s.label}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-stretch sm:items-center max-w-2xl mx-auto">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dishes..."
              className="flex-1 bg-white/60 border border-[var(--border)] px-4 py-3 text-[15px] outline-none focus:border-[var(--gold)] font-light"
            />
            <div className="flex flex-wrap justify-center gap-2">
              {(["all", "veg", "vegan", "gf"] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDiet(d)}
                  className={`px-4 py-2 text-[10px] uppercase tracking-[0.2em] border transition-colors ${
                    diet === d ? "bg-[var(--cocoa)] text-[var(--cream)] border-[var(--cocoa)]" : "border-[var(--border)] text-[var(--ink-muted)] hover:border-[var(--gold)]"
                  }`}
                >
                  {d === "all" ? "All" : d === "gf" ? "Gluten Free" : d}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Items list */}
      <section className="bg-[var(--cream)] pt-12 pb-24 lg:pb-32">
        <div className="mx-auto max-w-[920px] px-6 lg:px-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={section.id + query + diet}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-center italic text-[var(--ink-muted)] text-lg font-serif">{section.intro}</p>

              <div
                ref={listRef}
                onMouseMove={handleMove}
                onMouseLeave={() => setHovered(null)}
                className="relative mt-12"
              >
                <ul className="divide-y divide-[var(--border)]/70">
                  {visibleItems.map((item, i) => {
                    const isHover = hovered?.name === item.name;
                    return (
                      <motion.li
                        key={item.name}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.05 * i, duration: 0.5 }}
                        onMouseEnter={() => setHovered(item)}
                        onClick={() => setSelected(item)}
                        className="group py-6 grid grid-cols-[1fr_auto] gap-6 items-baseline cursor-pointer transition-[padding,opacity] duration-500"
                        style={{ opacity: hovered && !isHover ? 0.38 : 1 }}
                      >
                        <div>
                          <div className="flex items-baseline gap-3">
                            <h3 className={`text-xl text-[var(--ink)] font-serif transition-all duration-500 ${isHover ? "italic translate-x-2" : ""}`}>
                              <span className="bg-[length:0%_1px] bg-gradient-to-r from-[var(--gold)] to-[var(--gold)] bg-no-repeat bg-[position:0_100%] group-hover:bg-[length:100%_1px] transition-[background-size] duration-500">
                                {item.name}
                              </span>
                            </h3>
                            <span className="hidden sm:block flex-1 border-b border-dotted border-[var(--border)] translate-y-[-4px]" />
                          </div>
                          <p className="mt-2 text-[13px] tracking-[0.06em] text-[var(--ink-muted)]">{item.notes}</p>
                        </div>
                        <div className="text-[var(--cocoa)] font-medium tabular-nums">{item.price}</div>
                      </motion.li>
                    );
                  })}
                </ul>

                {/* Floating hover preview (desktop only) */}
                <AnimatePresence>
                  {hovered && (
                    <motion.div
                      key={hovered.name}
                      initial={{ opacity: 0, scale: 0.92, y: 8 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96, y: 4 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="pointer-events-none absolute z-30 hidden md:block w-[260px] rounded-md overflow-hidden bg-[var(--cream)] shadow-[0_30px_60px_-20px_rgba(43,33,24,0.45)] ring-1 ring-[var(--gold)]/30"
                      style={{
                        left: Math.min(pos.x + 24, (listRef.current?.clientWidth ?? 0) - 270),
                        top: Math.max(pos.y - 120, 0),
                      }}
                    >
                      <div className="overflow-hidden">
                        <motion.img
                          initial={{ scale: 1.1 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                          src={hovered.image}
                          alt={hovered.name}
                          className="w-full h-[180px] object-cover"
                        />
                      </div>
                      <div className="p-4">
                        <p className="text-[13px] leading-snug text-[var(--ink)]/85">{hovered.blurb}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-16 text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--ink-muted)]">All prices in INR, exclusive of taxes</p>
            <Link to="/contact" hash="reserve" className="btn-primary mt-8">Reserve a Table</Link>
          </div>
        </div>
      </section>

      <Dishes />

      {/* Detail modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selected.name}
          >
            <div className="absolute inset-0 bg-black/55 backdrop-blur-md" />
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
              className="relative w-full max-w-5xl max-h-[92svh] overflow-hidden bg-[var(--cream)] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.55)] rounded-sm"
            >
              <div className="pointer-events-none absolute inset-2 sm:inset-3 border border-[var(--gold)]/50" />
              <div className="pointer-events-none absolute inset-3 sm:inset-4 border border-[var(--gold)]/20" />

              <button
                onClick={() => setSelected(null)}
                aria-label="Close"
                className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 grid place-items-center w-9 h-9 rounded-full bg-[var(--cream)] text-[var(--ink)] hover:bg-[var(--cocoa)] hover:text-white transition-colors shadow"
              >
                <X size={16} />
              </button>

              <div className="grid md:grid-cols-2 max-h-[92svh] overflow-y-auto">
                <div className="relative bg-[var(--cream-warm)] p-5 sm:p-7">
                  <div className="overflow-hidden rounded-md">
                    <motion.img
                      initial={{ scale: 1.06 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                      src={selected.image}
                      alt={selected.name}
                      className="w-full h-[280px] sm:h-[420px] md:h-full md:max-h-[72svh] object-cover"
                    />
                  </div>
                </div>

                <div className="p-7 sm:p-10 lg:p-12 flex flex-col">
                  <Eyebrow>{section.label}</Eyebrow>
                  <h3 className="mt-3 font-serif text-3xl sm:text-4xl text-[var(--ink)] leading-tight">{selected.name}</h3>
                  <div className="mt-3 flex items-center gap-3">
                    <span className="h-px w-10 bg-[var(--gold)]" />
                    <span className="text-[var(--cocoa)] font-medium tabular-nums">{selected.price}</span>
                  </div>

                  <p className="mt-6 text-[15px] leading-[1.85] text-[var(--ink-muted)]">{selected.blurb}</p>

                  <div className="mt-7 space-y-5 text-sm">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--cocoa)] font-semibold">Preparation</p>
                      <p className="mt-1.5 text-[var(--ink)]/85 leading-relaxed">{selected.preparation}</p>
                    </div>
                    <div className="h-px bg-[var(--border)]" />
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--cocoa)] font-semibold">Perfect pair</p>
                      <p className="mt-1.5 text-[var(--ink)]/85 leading-relaxed">{selected.pairing}</p>
                    </div>
                    <div className="h-px bg-[var(--border)]" />
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--cocoa)] font-semibold">Allergen information</p>
                      <p className="mt-1.5 text-[var(--ink)]/85 leading-relaxed">{selected.allergens}</p>
                    </div>
                  </div>

                  <div className="mt-9">
                    <Link to="/contact" hash="reserve" onClick={() => setSelected(null)} className="btn-primary">
                      Reserve a Table
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
