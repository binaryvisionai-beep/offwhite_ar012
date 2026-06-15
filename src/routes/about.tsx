import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Eyebrow } from "@/components/Eyebrow";
import { Testimonials } from "@/components/sections/Testimonials";
import arch from "@/assets/story-arch.jpg";
import dining from "@/assets/space-dining.jpg";
import bar from "@/assets/space-bar.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — The Off White" },
      { name: "description", content: "The story, philosophy and craft behind The Off White — a Mediterranean restaurant in Candolim, Goa." },
      { property: "og:title", content: "About — The Off White" },
      { property: "og:description", content: "Where architecture meets cuisine. Our story." },
    ],
  }),
  component: AboutPage,
});

const values = [
  { num: "01", title: "Mediterranean Soul", body: "Sun-soaked flavours, slow afternoons, generous hospitality. Every plate carries a memory of the sea." },
  { num: "02", title: "Crafted by Hand", body: "From the breads we bake at dawn to the cocktails stirred at dusk — every detail is made, not assembled." },
  { num: "03", title: "Architecture of Calm", body: "Arches, lime-washed walls, warm light. The room is the first course." },
];

const stats = [
  { v: "12+", l: "Years of craft" },
  { v: "08", l: "Signature dishes" },
  { v: "100%", l: "Made in-house" },
  { v: "4.9", l: "Guest rating" },
];

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title={<>A Quiet Devotion<br />to Detail</>}
        description="The Off White began as a love letter to the Mediterranean — to its light, its produce, its unhurried way of dining. Today, it is a sanctuary in the heart of Candolim."
        image={arch}
        crumb="About"
      />

      {/* Philosophy */}
      <section className="bg-[var(--cream)] py-24 lg:py-32">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-14 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10 items-center">
          <Reveal>
            <div className="overflow-hidden arch-top shadow-[0_30px_80px_-30px_rgba(43,33,24,0.35)]">
              <img src={dining} alt="Sunlit dining" className="w-full h-[420px] lg:h-[580px] object-cover transition-transform duration-[1.2s] hover:scale-[1.04]" />
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <Eyebrow>Our Philosophy</Eyebrow>
            <h2 className="mt-5 text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.1] text-[var(--ink)]">
              Cooking the way the<br />coast remembers it.
            </h2>
            <p className="mt-7 text-[var(--ink-muted)] leading-[1.9] max-w-lg">
              We source quietly — small fishermen at first light, herbs from gardens we know by name, olive oil from a single
              grove on the Aegean. Nothing arrives in a box. Everything arrives with a story.
            </p>
            <p className="mt-5 text-[var(--ink-muted)] leading-[1.9] max-w-lg">
              The kitchen is led by a small team who believe that restraint is the highest form of generosity. We season
              with intent. We plate with patience. We let the produce speak.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[var(--cream-warm)] py-24 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <Reveal className="text-center">
            <Eyebrow>What We Stand For</Eyebrow>
            <h2 className="mt-4 text-[clamp(2rem,3.6vw,3.2rem)] text-[var(--ink)]">Three quiet principles</h2>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {values.map((v, i) => (
              <Reveal key={v.num} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full bg-[var(--cream)] p-10 rounded-sm border border-[var(--border)]/60"
                >
                  <span className="font-serif italic text-4xl text-[var(--gold)]">{v.num}</span>
                  <div className="mt-4 h-px w-10 bg-[var(--gold)]/60" />
                  <h3 className="mt-6 text-2xl text-[var(--ink)]">{v.title}</h3>
                  <p className="mt-4 text-[var(--ink-muted)] leading-[1.85] text-[15px]">{v.body}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats band */}
      <section className="bg-[var(--cream)] py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6 text-center">
            {stats.map((s, i) => (
              <Reveal key={s.l} delay={i * 0.08}>
                <div>
                  <div className="font-serif text-5xl lg:text-6xl text-[var(--cocoa)]">{s.v}</div>
                  <div className="mt-3 h-px w-8 mx-auto bg-[var(--gold)]/60" />
                  <p className="mt-3 text-[11px] uppercase tracking-[0.28em] text-[var(--ink-muted)]">{s.l}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Chef cue */}
      <section className="relative bg-[var(--cream-warm)] py-24 lg:py-32 overflow-hidden">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 px-6 lg:px-10 items-center">
          <Reveal delay={0.1}>
            <Eyebrow>From the Kitchen</Eyebrow>
            <h2 className="mt-5 text-[clamp(2rem,3.6vw,3rem)] text-[var(--ink)] leading-[1.15]">
              "A great meal is just attention,<br />given generously."
            </h2>
            <p className="mt-7 text-[var(--ink-muted)] leading-[1.9] max-w-lg">
              Our kitchen is small by design. It lets us listen — to the produce, to the season, to the table. If you ever
              wonder who is cooking your dinner, please, ask. We'd love to come say hello.
            </p>
            <p className="mt-8 text-sm text-[var(--ink)]">— The Off White Kitchen</p>
            <Link to="/menu" className="btn-outline mt-10">See What's Cooking</Link>
          </Reveal>
          <Reveal>
            <div className="overflow-hidden arch-top shadow-[0_30px_80px_-30px_rgba(43,33,24,0.35)]">
              <img src={bar} alt="The bar" className="w-full h-[420px] lg:h-[560px] object-cover transition-transform duration-[1.2s] hover:scale-[1.04]" />
            </div>
          </Reveal>
        </div>
      </section>

      <Testimonials />
    </>
  );
}
