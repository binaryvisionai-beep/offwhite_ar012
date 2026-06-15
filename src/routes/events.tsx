import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Users, Wine, Sparkles, Music } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Eyebrow } from "@/components/Eyebrow";
import mural from "@/assets/space-mural.jpg";
import archway from "@/assets/space-archway.jpg";
import dining from "@/assets/space-dining.jpg";
import bar from "@/assets/space-bar.jpg";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Events & Private Dining — The Off White" },
      { name: "description", content: "Intimate celebrations, private dining, and seasonal events at The Off White, Candolim." },
      { property: "og:title", content: "Events — The Off White" },
      { property: "og:description", content: "Intimate celebrations, beautifully held." },
    ],
  }),
  component: EventsPage,
});

const formats = [
  { icon: Users, title: "Private Dining", capacity: "Up to 18 guests", body: "The Mural Room, yours alone. A bespoke set menu, a curated wine pairing, and a quiet kitchen at your service." },
  { icon: Wine, title: "Wine Evenings", capacity: "Up to 24 guests", body: "Monthly tasting flights led by our sommelier — Aegean coastlines to Tuscan hills, told over five courses." },
  { icon: Sparkles, title: "Celebrations", capacity: "Up to 40 guests", body: "Birthdays, anniversaries, quiet engagements. A room arranged for you, with cake, candles and the right kind of light." },
  { icon: Music, title: "Buyouts & Brand", capacity: "Up to 90 guests", body: "Full venue buyouts for launches, dinners and intimate productions. Discreet, considered, and entirely yours." },
];

const upcoming = [
  { date: "Feb 14", title: "A Mediterranean Valentine's", body: "Six courses, paired wines, candlelight and a string duo. Seating at 7:30pm and 9:30pm." },
  { date: "Mar 02", title: "Aegean Wine Evening", body: "An evening across the Greek islands — Assyrtiko, Agiorgitiko and a slow grilled lamb." },
  { date: "Mar 21", title: "Spring Garden Lunch", body: "A long table on the verandah. Local produce, easy wines, slow afternoons." },
];

function EventsPage() {
  return (
    <>
      <PageHero
        eyebrow="Events & Private Dining"
        title={<>Occasions, quietly<br />beautifully held.</>}
        description="From an unhurried lunch for ten to a full venue buyout — we host the moments that matter, with the same care we cook."
        image={mural}
        crumb="Events"
      />

      {/* Formats */}
      <section className="bg-[var(--cream)] py-24 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <Reveal className="text-center">
            <Eyebrow>Formats</Eyebrow>
            <h2 className="mt-4 text-[clamp(2rem,3.6vw,3rem)] text-[var(--ink)]">Four ways to gather</h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {formats.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full bg-[var(--cream-warm)] p-10 rounded-sm border border-[var(--border)]/60"
                >
                  <div className="w-12 h-12 rounded-full bg-[var(--cocoa)]/10 text-[var(--cocoa)] flex items-center justify-center">
                    <f.icon size={20} />
                  </div>
                  <h3 className="mt-6 text-2xl text-[var(--ink)]">{f.title}</h3>
                  <p className="mt-2 text-[11px] uppercase tracking-[0.28em] text-[var(--gold)]">{f.capacity}</p>
                  <p className="mt-5 text-[var(--ink-muted)] leading-[1.85] text-[15px]">{f.body}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming */}
      <section className="bg-[var(--cream-warm)] py-24 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <Reveal className="text-center">
            <Eyebrow>Upcoming</Eyebrow>
            <h2 className="mt-4 text-[clamp(2rem,3.6vw,3rem)] text-[var(--ink)]">This season at the restaurant</h2>
          </Reveal>

          <ul className="mt-14 divide-y divide-[var(--border)]/70 max-w-3xl mx-auto">
            {upcoming.map((u, i) => (
              <Reveal key={u.title} delay={i * 0.08}>
                <li className="py-8 grid grid-cols-[auto_1fr_auto] gap-6 items-center group">
                  <div className="text-center w-20">
                    <div className="font-serif text-2xl text-[var(--cocoa)]">{u.date.split(" ")[1]}</div>
                    <div className="text-[10px] uppercase tracking-[0.28em] text-[var(--ink-muted)]">{u.date.split(" ")[0]}</div>
                  </div>
                  <div>
                    <h3 className="text-xl text-[var(--ink)]">{u.title}</h3>
                    <p className="mt-2 text-[var(--ink-muted)] text-[14px] leading-[1.7]">{u.body}</p>
                  </div>
                  <Link
                    to="/contact"
                    hash="enquire"
                    className="hidden sm:inline-flex text-[11px] uppercase tracking-[0.24em] text-[var(--cocoa)] border-b border-[var(--cocoa)]/40 pb-0.5 group-hover:border-[var(--cocoa)] transition-colors"
                  >
                    Enquire
                  </Link>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Spaces strip */}
      <section className="bg-[var(--cream)] py-24 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 grid grid-cols-2 lg:grid-cols-4 gap-5">
          {[archway, dining, bar, mural].map((src, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="overflow-hidden rounded-sm aspect-[4/5] group">
                <img src={src} alt="" className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-[1.06]" />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[var(--cream-warm)] py-24 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <Eyebrow>Plan With Us</Eyebrow>
          <h2 className="mt-4 text-[clamp(1.8rem,3vw,2.6rem)] text-[var(--ink)]">Tell us what you're imagining.</h2>
          <p className="mt-5 text-[var(--ink-muted)] leading-[1.9]">
            Share the date, the guest count and the mood — we'll send a proposal within 24 hours.
          </p>
          <Link to="/contact" hash="enquire" className="btn-primary mt-8">Start an Enquiry</Link>
        </div>
      </section>
    </>
  );
}
