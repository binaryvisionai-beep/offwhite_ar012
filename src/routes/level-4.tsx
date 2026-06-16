import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { IMG, PAGE_HERO } from "@/lib/images";

export const Route = createFileRoute("/level-4")({
  head: () => ({
    meta: [
      { title: "Level 4 — Fine Dining & Bar | The Off White" },
      { name: "description", content: "Refined global cuisine, crafted cocktails, and intimate ambience at Level 4 Fine Dining & Bar, South Goa." },
    ],
  }),
  component: Level4Page,
});

const highlights = [
  { title: "Award-Winning Cuisine", body: "Global fusion menus crafted by Executive Chef Santosh Kumar with seasonal, locally-sourced ingredients." },
  { title: "Craft Cocktail Bar", body: "An extensive cellar of wines, spirits, and signature cocktails designed to complement every course." },
  { title: "Artistic Ambience", body: "Handcrafted interiors, woven lanterns, and breathtaking views — dining as an experience." },
  { title: "Intimate Setting", body: "Perfect for romantic dinners, business lunches, and unhurried evenings with impeccable service." },
];

const sampleMenu = [
  { cat: "Starters", items: ["Truffle Burrata · ₹895", "Tuna Tartare · ₹920", "Grilled Octopus · ₹1,295"] },
  { cat: "Mains", items: ["Herb Crusted Sea Bass · ₹1,395", "Lamb Rack · ₹1,495", "Wild Mushroom Risotto · ₹895"] },
  { cat: "Desserts", items: ["Chocolate Dome · ₹595", "Tiramisu · ₹495", "Pistachio Semifreddo · ₹545"] },
];

function Level4Page() {
  return (
    <>
      <PageHero
        eyebrow="Level 4"
        title={<>Fine Dining<br />&amp; Bar</>}
        description="A refined sanctuary of global flavours, crafted cocktails, and timeless elegance in the heart of South Goa."
        image={PAGE_HERO.level4}
        crumb="Level 4"
      />

      <section className="bg-[var(--cream)] py-24 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="label-eyebrow">The Experience</p>
            <h2 className="mt-4 heading-section text-[clamp(2rem,3.6vw,3rem)]">
              Where Every Course Tells a Story
            </h2>
            <p className="mt-6 text-[var(--ink-muted)] font-light text-[17px] leading-[1.9]">
              Level 4 is The Off White&apos;s signature dining floor — a space where award-winning global cuisine meets
              artistic ambience. Dress smart-casual and prepare for an evening of refined indulgence.
            </p>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
            {highlights.map((h, i) => (
              <Reveal key={h.title} delay={i * 0.08}>
                <div className="p-8 border border-[var(--border)]/60 bg-[var(--cream-warm)] gold-glow-hover">
                  <h3 className="text-xl text-[var(--ink)] font-normal">{h.title}</h3>
                  <p className="mt-3 text-[var(--ink-muted)] font-light leading-[1.85]">{h.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gold-texture py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="label-eyebrow">Dress Code</p>
            <h2 className="mt-4 heading-section text-[clamp(1.8rem,3vw,2.4rem)]">Smart Casual</h2>
            <p className="mt-5 text-[var(--ink-muted)] font-light leading-[1.9] text-[17px]">
              We invite guests to dress with intention — tailored separates, elegant dresses, and polished footwear.
              No beachwear, flip-flops, or athletic wear after 6 PM.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-[var(--cream-warm)] py-24 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <Reveal>
            <div className="overflow-hidden gold-glow">
              <img src={IMG.bar} alt="Level 4 cocktail bar" className="w-full h-[420px] object-cover" loading="lazy" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="label-eyebrow">Sample Menu</p>
            <h2 className="mt-4 heading-section text-[clamp(1.8rem,3vw,2.6rem)]">A Taste of Level 4</h2>
            <div className="mt-8 space-y-6">
              {sampleMenu.map((s) => (
                <div key={s.cat}>
                  <h4 className="text-[11px] uppercase tracking-[0.22em] text-[var(--gold)] font-medium">{s.cat}</h4>
                  <ul className="mt-3 space-y-2 text-[var(--ink-muted)] font-light">
                    {s.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              ))}
            </div>
            <Link to="/menu" className="btn-outline mt-8">View Full Menu</Link>
          </Reveal>
        </div>
      </section>

      <section className="bg-[var(--cream)] py-20 text-center">
        <Reveal className="mx-auto max-w-xl px-6">
          <h2 className="heading-section text-[clamp(1.8rem,3vw,2.4rem)]">Reserve Your Table</h2>
          <p className="mt-4 text-[var(--ink-muted)] font-light">Experience Level 4 fine dining — book online or via WhatsApp.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/reservations" className="btn-gold">Reserve a Table</Link>
            <Link to="/gallery" className="btn-outline">View Gallery</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
