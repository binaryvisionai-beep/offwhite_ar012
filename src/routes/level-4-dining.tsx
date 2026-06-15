import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { Eyebrow } from "@/components/Eyebrow";
import dining from "@/assets/space-dining.jpg";

export const Route = createFileRoute("/level-4-dining")({
  head: () => ({
    meta: [
      { title: "Level 4 Dining — The Off White" },
      { name: "description", content: "Level 4 Dining at The Off White — a refined floor for unhurried meals." },
      { property: "og:title", content: "Level 4 Dining — The Off White" },
      { property: "og:description", content: "A refined floor for unhurried meals." },
    ],
  }),
  component: Level4Page,
});

function Level4Page() {
  return (
    <>
      <PageHero
        eyebrow="Level 4"
        title={<>Level 4<br />Dining.</>}
        description="A dedicated dining floor — quiet light, slow service, and a kitchen at full song."
        image={dining}
        crumb="Level 4 Dining"
      />
      <section className="bg-[var(--cream)] py-24 lg:py-32 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <Eyebrow>Coming Soon</Eyebrow>
          <h2 className="mt-4 text-[clamp(1.8rem,3vw,2.6rem)] text-[var(--ink)]">A page in the making.</h2>
          <p className="mt-5 text-[var(--ink-muted)] leading-[1.9]">
            Detailed UI and content for Level 4 Dining will arrive shortly. In the meantime, reserve a table and experience it in person.
          </p>
          <Link to="/contact" hash="reserve" className="btn-primary mt-8">Reserve a Table</Link>
        </div>
      </section>
    </>
  );
}
