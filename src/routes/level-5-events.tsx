import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Sofa, Sun, Sparkles, MapPin, Users, ArrowUpDown, Wine, Camera } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/level-5-events")({
  head: () => ({
    meta: [
      { title: "Level 5 — Events & Parties | The Off White" },
      { name: "description", content: "Grand. Airy. Unforgettable. Level 5 at The Off White transforms for galas, weddings, private dinners and celebrations." },
      { property: "og:title", content: "Level 5 — Events & Parties" },
      { property: "og:description", content: "Grand. Airy. Unforgettable." },
    ],
  }),
  component: Level5Page,
});

/* Reference palette derived from the uploaded design */
const SAND = "#EFE6D4";
const SAND_SOFT = "#F3EBDC";
const SAND_WARM = "#E7DBC4";
const OLIVE = "#6E7A4A";
const OLIVE_DARK = "#5A6638";
const INK = "#2A2520";
const INK_SOFT = "#7A6E5E";
const HAIRLINE = "#B7A988";

/* Curated photography that matches the reference vibe */
const HERO_IMG =
  "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1400&q=80";
const TERRACE_IMG =
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80";

const features = [
  { icon: Sofa, title: "Flexible Spaces", body: "Adaptable layouts for intimate or grand celebrations." },
  { icon: Sun, title: "Natural Light", body: "Flooded with daylight and beautiful architectural views." },
  { icon: Sparkles, title: "Custom Setups", body: "Tailored decor and arrangements to match your vision." },
  { icon: MapPin, title: "Dedicated Service", body: "Our team ensures every detail is perfect, every time." },
];

const occasions = [
  { label: "Corporate Events", img: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=700&q=80" },
  { label: "Weddings",         img: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=700&q=80" },
  { label: "Birthday Parties", img: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=700&q=80" },
  { label: "Private Dinners",  img: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=700&q=80" },
  { label: "Social Celebrations", img: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=700&q=80" },
];

const amenities = [
  { icon: Users,       title: "100",          sub: "Guests Capacity" },
  { icon: ArrowUpDown, title: "Double Height",sub: "Ceiling" },
  { icon: Wine,        title: "Private Bar",  sub: "Options" },
  { icon: Camera,      title: "Audio Visual", sub: "Support" },
];

function Level5Page() {
  return (
    <div style={{ background: SAND, color: INK }} className="overflow-hidden">
      {/* ───────────── HERO ───────────── */}
      <section className="relative pt-28 sm:pt-32 lg:pt-36 pb-16 lg:pb-24">
        {/* Faint rectangle frame behind image */}
        <div
          className="hidden lg:block absolute pointer-events-none"
          style={{
            top: "5.5rem",
            left: "47%",
            right: "8%",
            bottom: "18%",
            border: `1px solid ${HAIRLINE}`,
            opacity: 0.55,
          }}
        />
        {/* Dotted arc, right of image */}
        <div className="pointer-events-none absolute top-20 right-6 w-56 h-56 opacity-50 hidden md:block">
          <svg viewBox="0 0 200 200" className="w-full h-full">
            {Array.from({ length: 70 }).map((_, i) => {
              const a = (i / 70) * Math.PI * 1.6 - 0.3;
              return (
                <circle
                  key={i}
                  cx={100 + Math.cos(a) * 92}
                  cy={100 + Math.sin(a) * 92}
                  r="1.1"
                  fill={OLIVE}
                />
              );
            })}
          </svg>
        </div>

        <div className="mx-auto max-w-[1240px] px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-[0.95fr_1.25fr] gap-12 lg:gap-14 items-center">
          {/* LEFT — copy block */}
          <div className="relative z-10">
            <motion.p
              initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-[10.5px] tracking-[0.34em] uppercase font-medium"
              style={{ color: INK_SOFT }}
            >
              Level 5
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1.05, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 font-serif font-normal leading-[0.96] text-[clamp(2.8rem,6.4vw,5.2rem)]"
            >
              Events &<br />Parties
            </motion.h1>

            {/* Hairline divider, as in reference */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              style={{ background: HAIRLINE, transformOrigin: "left", height: 1, width: 88 }}
              className="mt-7"
            />

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="mt-5 font-serif text-[clamp(1.15rem,1.55vw,1.4rem)]"
            >
              Grand. Airy. Unforgettable.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.85 }}
              className="mt-5 max-w-[22rem] text-[13.5px] leading-[1.95]"
              style={{ color: INK_SOFT }}
            >
              From corporate galas to private dinners,
              our space transforms to elevate
              every celebration.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.05 }}
              className="mt-9"
            >
              <a
                href="#explore"
                className="group inline-flex items-center gap-3 px-7 py-[14px] text-[10.5px] tracking-[0.3em] uppercase font-semibold text-white transition-all duration-300 active:translate-y-[1px]"
                style={{ background: OLIVE }}
                onMouseEnter={(e) => (e.currentTarget.style.background = OLIVE_DARK)}
                onMouseLeave={(e) => (e.currentTarget.style.background = OLIVE)}
              >
                Explore Level 5
                <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </motion.div>
          </div>

          {/* RIGHT — organic blob image with seal */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 1.04, filter: "blur(12px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-full aspect-[1/1.05] overflow-hidden"
                style={{
                  borderRadius: "60% 40% 48% 52% / 54% 50% 50% 46%",
                  boxShadow: "0 35px 90px -35px rgba(80,60,30,0.4)",
                }}
              >
                <img
                  src={HERO_IMG}
                  alt="Level 5 events hall with chandeliers and palms"
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="eager"
                />
              </motion.div>

              {/* Floating olive seal */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, delay: 1, ease: [0.22, 1.4, 0.5, 1] }}
                className="absolute -right-1 sm:right-4 bottom-12 sm:bottom-20 w-[108px] h-[108px] sm:w-[128px] sm:h-[128px]"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full"
                  style={{ background: OLIVE }}
                >
                  <svg viewBox="0 0 130 130" className="absolute inset-0 w-full h-full">
                    <defs>
                      <path id="seal-c" d="M65,65 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
                    </defs>
                    <text fill="#F1E9D3" style={{ fontSize: 9.5, letterSpacing: 5, fontFamily: "Inter" }}>
                      <textPath href="#seal-c">CELEBRATE • BEAUTIFULLY • CELEBRATE • BEAUTIFULLY •</textPath>
                    </text>
                  </svg>
                </motion.div>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#F1E9D3" strokeWidth="1.2">
                    <path d="M12 2C13 6 17 8 21 8c-4 0-7 3-7 7 0-4-3-7-7-7 4 0 7-3 7-7M12 13c0 4-3 7-7 7 4 0 7 3 7 7 0-4 3-7 7-7-4 0-7-3-7-7" />
                  </svg>
                </div>
              </motion.div>

              {/* Tiny dots top-right of image */}
              <div className="absolute -top-2 right-10 pointer-events-none">
                <svg width="70" height="70" viewBox="0 0 70 70">
                  {Array.from({ length: 16 }).map((_, i) => (
                    <circle key={i} cx={6 + (i % 4) * 18} cy={6 + Math.floor(i / 4) * 18} r="1.1" fill={OLIVE} opacity="0.55" />
                  ))}
                </svg>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Curved divider into next section */}
        <svg className="absolute -bottom-px left-0 w-full" viewBox="0 0 1440 90" preserveAspectRatio="none" style={{ height: 70 }}>
          <path d="M0,90 C360,8 1080,8 1440,90 L1440,90 L0,90 Z" fill={SAND_SOFT} />
        </svg>
      </section>

      {/* ───────────── CELEBRATE IN YOUR STYLE ───────────── */}
      <section id="explore" style={{ background: SAND_SOFT }} className="pt-16 lg:pt-24 pb-14 lg:pb-20">
        <div className="mx-auto max-w-[1240px] px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-[0.85fr_1.85fr] gap-12 lg:gap-16">
          <Reveal>
            <p className="text-[10.5px] tracking-[0.34em] uppercase" style={{ color: INK_SOFT }}>
              Made for Memories
            </p>
            <h2 className="mt-5 font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.05]">
              Celebrate<br />in Your Style
            </h2>
            <p className="mt-6 text-[13.5px] leading-[1.95] max-w-[18rem]" style={{ color: INK_SOFT }}>
              Versatile spaces, bespoke setups and seamless experiences – we handle it all.
            </p>
          </Reveal>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.08}>
                <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.4 }} className="text-center">
                  <div className="inline-flex w-11 h-11 items-center justify-center" style={{ color: OLIVE }}>
                    <f.icon size={26} strokeWidth={1.25} />
                  </div>
                  <h3 className="mt-3 text-[10.5px] tracking-[0.3em] uppercase font-semibold" style={{ color: INK }}>
                    {f.title}
                  </h3>
                  <p className="mt-3 text-[12.5px] leading-[1.85] max-w-[12rem] mx-auto" style={{ color: INK_SOFT }}>
                    {f.body}
                  </p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── EVERY OCCASION ───────────── */}
      <section style={{ background: SAND_SOFT }} className="pb-20 lg:pb-28">
        <div className="mx-auto max-w-[1240px] px-6 lg:px-12">
          <Reveal>
            <div className="flex items-center justify-center gap-5 mb-2">
              <span className="h-px w-20" style={{ background: HAIRLINE }} />
              <span className="text-[10px] tracking-[0.36em] uppercase" style={{ color: INK_SOFT }}>
                Perfect For
              </span>
              <span className="h-px w-20" style={{ background: HAIRLINE }} />
            </div>
            <h2
              className="text-center font-normal text-[clamp(2.6rem,5.2vw,4.4rem)] leading-tight"
              style={{ fontFamily: "Italianno, cursive", color: INK }}
            >
              Every Occasion
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 lg:gap-6">
            {occasions.map((o, i) => (
              <Reveal key={o.label} delay={i * 0.07}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="group"
                >
                  <div
                    className="relative overflow-hidden aspect-[4/5]"
                    style={{ borderRadius: "9999px 9999px 14px 14px" }}
                  >
                    <img
                      src={o.img}
                      alt={o.label}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]"
                    />
                  </div>
                  <p className="mt-5 text-center text-[10px] tracking-[0.32em] uppercase font-semibold" style={{ color: INK }}>
                    {o.label}
                  </p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── CAPACITY & AMENITIES STRIP ───────────── */}
      <section className="relative">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1.5fr_0.55fr]">
          {/* Terrace image */}
          <div className="relative h-[300px] lg:h-auto min-h-[320px] overflow-hidden">
            <motion.img
              initial={{ scale: 1.08 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              src={TERRACE_IMG}
              alt="Terrace at sunset with string lights"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* Center block */}
          <div style={{ background: SAND_WARM }} className="py-14 lg:py-20 px-6 lg:px-12 flex flex-col items-center justify-center">
            <Reveal>
              <p className="text-[10px] tracking-[0.36em] uppercase text-center" style={{ color: INK_SOFT }}>
                Capacity & Amenities
              </p>
              <div className="mt-9 grid grid-cols-2 sm:grid-cols-4 gap-x-10 gap-y-8">
                {amenities.map((a, i) => (
                  <motion.div
                    key={a.title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.08 }}
                    className="text-center"
                  >
                    <div className="inline-flex items-center justify-center" style={{ color: OLIVE }}>
                      <a.icon size={24} strokeWidth={1.3} />
                    </div>
                    <p className="mt-3 text-[12px] font-semibold" style={{ color: INK }}>{a.title}</p>
                    <p className="mt-1 text-[10.5px]" style={{ color: INK_SOFT }}>{a.sub}</p>
                  </motion.div>
                ))}
              </div>

              <div className="mt-10 flex justify-center">
                <Link
                  to="/contact"
                  hash="enquire"
                  className="group inline-flex items-center gap-3 px-9 py-[14px] text-[10.5px] tracking-[0.32em] uppercase font-semibold transition-colors duration-300 active:translate-y-[1px]"
                  style={{ border: `1px solid ${OLIVE}`, color: OLIVE }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = OLIVE; e.currentTarget.style.color = "#fff"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = OLIVE; }}
                >
                  Inquire Now
                  <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Decorative palm + vase */}
          <div style={{ background: SAND_WARM }} className="relative hidden lg:flex items-end justify-center pb-4 pr-4">
            <svg viewBox="0 0 200 320" className="w-full h-full max-h-[440px]">
              <g stroke="#A6B07F" strokeWidth="1.1" fill="none" opacity="0.9">
                <path d="M150 310 Q140 180 108 60" />
                {Array.from({ length: 20 }).map((_, i) => {
                  const t = i / 20;
                  const x = 150 - t * 42 - t * t * 10;
                  const y = 310 - t * 250;
                  const len = 20 + t * 32;
                  return (
                    <g key={i}>
                      <path d={`M${x} ${y} Q${x - len * 0.6} ${y - 4} ${x - len} ${y + 6}`} />
                      <path d={`M${x} ${y} Q${x + len * 0.6} ${y - 6} ${x + len} ${y + 4}`} />
                    </g>
                  );
                })}
              </g>
              <g fill="#D6C6A6" stroke="#B5A381" strokeWidth="0.6">
                <path d="M70 312 Q54 296 60 274 Q60 258 72 252 Q88 248 94 258 Q98 274 88 294 Q84 304 80 312 Z" />
              </g>
            </svg>
          </div>
        </div>
      </section>
    </div>
  );
}
