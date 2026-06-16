import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Testimonials } from "@/components/sections/Testimonials";
import { TEAM, AWARDS } from "@/lib/site-data";
import { IMG, PAGE_HERO } from "@/lib/images";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — The Off White Bar & Grill" },
      { name: "description", content: "Our story, philosophy, team, and awards. Founded by Mrs. Arati Menon, led by Chef Santosh Kumar in South Goa." },
    ],
  }),
  component: AboutPage,
});

const values = [
  { num: "01", title: "Global Flavours", body: "Award-winning fusion cuisine celebrating ingredients from across the world, rooted in Goan hospitality." },
  { num: "02", title: "Artistic Ambience", body: "Handcrafted interiors, woven lanterns, and thoughtful design — the room is part of the experience." },
  { num: "03", title: "Two Worlds", body: "Level 4 for refined dining, Level 5 for grand celebrations — one destination, infinite possibilities." },
];

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={<>Our Story,<br />Our Passion</>}
        description="Founded by Mrs. Arati Menon and led by Executive Chef Santosh Kumar — award-winning global cuisine in an artistic South Goa setting."
        image={PAGE_HERO.about}
        crumb="About"
      />

      <section className="bg-[var(--cream)] py-24 lg:py-32">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-14 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10 items-center">
          <Reveal>
            <div className="overflow-hidden gold-glow">
              <img src={IMG.interior} alt="The Off White interior" className="w-full h-[420px] lg:h-[560px] object-cover" loading="lazy" />
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="label-eyebrow">The Off White Experience</p>
            <h2 className="mt-5 heading-section text-[clamp(2rem,3.6vw,3.2rem)]">
              A Sanctuary of<br />Refined Indulgence
            </h2>
            <p className="mt-7 text-[var(--ink-muted)] leading-[1.9] max-w-lg font-light text-[17px]">
              Nestled along the pristine shores of South Goa, The Off White Bar &amp; Grill is more than a restaurant —
              it is a celebration of flavour, light, and space. From sunlit afternoons at Level 4 to grand celebrations
              at Level 5, every detail is crafted to make your experience beautifully unforgettable.
            </p>
            <p className="mt-5 text-[var(--ink-muted)] leading-[1.9] max-w-lg font-light text-[17px]">
              What makes us unique in South Goa is the marriage of award-winning global cuisine with an artistic ambience
              that feels both timeless and distinctly Goan.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-gold-texture py-24 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <Reveal>
            <p className="label-eyebrow">Founder</p>
            <div className="mt-6 overflow-hidden gold-glow">
              <img src={IMG.founder} alt={TEAM[0].name} className="w-full h-[360px] lg:h-[440px] object-cover" loading="lazy" />
            </div>
            <h2 className="mt-8 heading-section text-[clamp(1.8rem,3vw,2.6rem)]">{TEAM[0].name}</h2>
            <p className="mt-2 text-[var(--gold)] text-[13px] uppercase tracking-[0.18em] font-light">{TEAM[0].role}</p>
            <p className="mt-5 text-[var(--ink-muted)] font-light leading-[1.9] text-[17px]">{TEAM[0].bio}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="label-eyebrow">Chef</p>
            <div className="mt-6 overflow-hidden gold-glow">
              <img src={IMG.founder2} alt={TEAM[1].name} className="w-full h-[360px] lg:h-[440px] object-cover" loading="lazy" />
            </div>
            <h2 className="mt-8 heading-section text-[clamp(1.8rem,3vw,2.6rem)]">{TEAM[1].name}</h2>
            <p className="mt-2 text-[var(--gold)] text-[13px] uppercase tracking-[0.18em] font-light">{TEAM[1].role}</p>
            <p className="mt-3 dish-card-notes">Global fusion · Seasonal ingredients · Tasting menus</p>
            <p className="mt-4 text-[var(--ink-muted)] font-light leading-[1.9] text-[17px]">{TEAM[1].bio}</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-[var(--cream-warm)] py-24 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <Reveal className="text-center">
            <p className="label-eyebrow">What We Stand For</p>
            <h2 className="mt-4 heading-section text-[clamp(2rem,3.6vw,3rem)]">Three Quiet Principles</h2>
          </Reveal>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <Reveal key={v.num} delay={i * 0.08}>
                <div className="text-center p-8 border border-[var(--border)]/50 bg-[var(--cream)]">
                  <span className="font-serif italic text-4xl text-[var(--gold)]">{v.num}</span>
                  <h3 className="mt-4 text-xl text-[var(--ink)]">{v.title}</h3>
                  <p className="mt-3 text-[var(--ink-muted)] font-light leading-[1.85]">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--cream)] py-24 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <Reveal className="text-center mb-14">
            <p className="label-eyebrow">Our Team</p>
            <h2 className="mt-4 heading-section text-[clamp(2rem,3.6vw,3rem)]">The People Behind the Experience</h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-3xl mx-auto">
            {TEAM.map((member, i) => (
              <Reveal key={member.name} delay={i * 0.1}>
                <div className="text-center p-8 bg-[var(--cream-warm)] border border-[var(--border)]/50">
                  <div className="mx-auto w-24 h-24 rounded-full overflow-hidden border-2 border-[var(--gold)]/30">
                    <img src={i === 0 ? IMG.founder : IMG.founder2} alt={member.name} className="h-full w-full object-cover" />
                  </div>
                  <h3 className="mt-5 text-xl text-[var(--ink)]">{member.name}</h3>
                  <p className="mt-1 text-[var(--gold)] text-[13px] uppercase tracking-[0.18em] font-light">{member.role}</p>
                  <p className="mt-4 text-[var(--ink-muted)] font-light leading-[1.85]">{member.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--cream-warm)] py-24 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10 text-center">
          <Reveal>
            <p className="label-eyebrow">Awards & Recognition</p>
            <h2 className="mt-4 heading-section text-[clamp(2rem,3.6vw,3rem)]">Celebrated in South Goa</h2>
            <ul className="mt-10 space-y-4 max-w-lg mx-auto">
              {AWARDS.map((a) => (
                <li key={a} className="text-[var(--ink-muted)] font-light text-[17px] italic">{a}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15} className="mt-16 max-w-4xl mx-auto overflow-x-auto">
            <table className="w-full text-left border-collapse text-[15px]">
              <thead>
                <tr className="border-b border-[var(--border)]">
                  <th className="py-4 pr-4 font-normal text-[var(--ink-muted)]" />
                  <th className="py-4 px-4 font-normal text-[var(--ink)]">Level 4</th>
                  <th className="py-4 px-4 font-normal text-[var(--ink)]">Level 5</th>
                </tr>
              </thead>
              <tbody className="text-[var(--ink-muted)] font-light">
                {[
                  ["Experience", "Fine dining & bar", "Events & celebrations"],
                  ["Capacity", "Intimate tables", "Up to 50 guests"],
                  ["Best for", "Date nights, business lunches", "Birthdays, corporate, weddings"],
                  ["Service", "À la carte & tasting menus", "Custom packages & full venue hire"],
                ].map(([label, l4, l5]) => (
                  <tr key={label} className="border-b border-[var(--border)]/50">
                    <td className="py-4 pr-4 text-[var(--gold)] text-[11px] uppercase tracking-[0.18em]">{label}</td>
                    <td className="py-4 px-4">{l4}</td>
                    <td className="py-4 px-4">{l5}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>

          <Reveal delay={0.15} className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <Link to="/level-4" className="p-8 bg-[var(--cream)] border border-[var(--border)] gold-glow-hover text-left block">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--gold)]">Level 4</p>
              <h3 className="mt-2 text-xl text-[var(--ink)]">Fine Dining &amp; Bar</h3>
              <p className="mt-2 text-[var(--ink-muted)] font-light text-[15px]">Refined cuisine, crafted cocktails, intimate ambience.</p>
            </Link>
            <Link to="/level-5" className="p-8 bg-[var(--cream)] border border-[var(--border)] gold-glow-hover text-left block">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--gold)]">Level 5</p>
              <h3 className="mt-2 text-xl text-[var(--ink)]">Events &amp; Parties</h3>
              <p className="mt-2 text-[var(--ink-muted)] font-light text-[15px]">Up to 50 guests, double-ceiling venue, full customisation.</p>
            </Link>
          </Reveal>
        </div>
      </section>

      <Testimonials />
    </>
  );
}
