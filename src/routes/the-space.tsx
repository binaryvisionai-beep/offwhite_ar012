import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Eyebrow } from "@/components/Eyebrow";
import { Space } from "@/components/sections/Space";
import archway from "@/assets/space-archway.jpg";
import bar from "@/assets/space-bar.jpg";
import mural from "@/assets/space-mural.jpg";
import dining from "@/assets/space-dining.jpg";

export const Route = createFileRoute("/the-space")({
  head: () => ({
    meta: [
      { title: "The Space — The Off White" },
      { name: "description", content: "Arches, light, lime-washed walls and warm wood. Discover the rooms of The Off White." },
      { property: "og:title", content: "The Space — The Off White" },
      { property: "og:description", content: "Every corner has a story." },
    ],
  }),
  component: SpacePage,
});

const rooms = [
  { img: archway, title: "The Archway Corner", body: "An intimate alcove framed by hand-finished arches — our most requested table for two." },
  { img: bar, title: "The Bar", body: "Where conversation begins. A slow counter, soft amber light and a barman who remembers your name." },
  { img: mural, title: "The Mural Seating", body: "A hand-painted Mediterranean mural watches over long, lingering lunches." },
  { img: dining, title: "The Sunlit Dining", body: "Tall windows, white linen and a quiet hum — the room at its most golden between three and five." },
];

function SpacePage() {
  return (
    <>
      <PageHero
        eyebrow="The Space"
        title={<>Rooms that hold<br />their breath.</>}
        description="An old building, rebuilt slowly, by hand. We left the walls a little uneven and the light entirely alone."
        image={archway}
        crumb="The Space"
      />

      {/* Rooms — alternating */}
      <section className="bg-[var(--cream)] py-24 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10 space-y-24 lg:space-y-32">
          {rooms.map((r, i) => (
            <Reveal key={r.title} delay={0.05}>
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""}`}>
                <div className="overflow-hidden arch-top shadow-[0_30px_80px_-30px_rgba(43,33,24,0.35)]">
                  <img src={r.img} alt={r.title} className="w-full h-[380px] lg:h-[520px] object-cover transition-transform duration-[1.2s] hover:scale-[1.05]" />
                </div>
                <div>
                  <span className="font-serif italic text-[var(--gold)] text-3xl">0{i + 1}</span>
                  <div className="mt-3 h-px w-10 bg-[var(--gold)]/60" />
                  <h2 className="mt-6 text-[clamp(1.8rem,3vw,2.6rem)] text-[var(--ink)]">{r.title}</h2>
                  <p className="mt-6 text-[var(--ink-muted)] leading-[1.9] max-w-lg">{r.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Space />

      <section className="bg-[var(--cream-warm)] py-20 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <Eyebrow>Visit Us</Eyebrow>
          <h2 className="mt-4 text-[clamp(1.8rem,3vw,2.6rem)] text-[var(--ink)]">Come, see it for yourself.</h2>
          <p className="mt-5 text-[var(--ink-muted)] leading-[1.9]">Photographs only do so much. The room is waiting.</p>
          <Link to="/contact" hash="reserve" className="btn-primary mt-8">Reserve a Table</Link>
        </div>
      </section>
    </>
  );
}
