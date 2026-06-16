import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { IMG } from "@/lib/images";

export const Route = createFileRoute("/journal")({
  head: () => ({
    meta: [
      { title: "Journal — The Off White Bar & Grill" },
      { name: "description", content: "Events calendar, chef specials, press mentions, and what's new at The Off White in South Goa." },
    ],
  }),
  component: JournalPage,
});

const posts = [
  {
    date: "Jun 2026",
    category: "Chef Special",
    title: "Summer Tasting Menu by Chef Santosh Kumar",
    excerpt: "A six-course journey celebrating Goan produce with global techniques — available exclusively at Level 4.",
    img: IMG.dish1,
  },
  {
    date: "May 2026",
    category: "Events",
    title: "Level 5 Brunch Parties Are Back",
    excerpt: "Double-ceiling venue, live music, and curated brunch menus every Sunday. Book for groups of 10–50.",
    img: IMG.level5,
  },
  {
    date: "Apr 2026",
    category: "Press",
    title: "Award-Winning Global Cuisine in South Goa",
    excerpt: "The Off White recognised for excellence in fine dining and events hospitality across Margao and Navelim.",
    img: IMG.interior,
  },
  {
    date: "Mar 2026",
    category: "What's On",
    title: "Themed Cocktail Nights at Level 4 Bar",
    excerpt: "Every Friday — curated cocktail pairings with small plates, live jazz, and sunset views.",
    img: IMG.bar,
  },
];

function JournalPage() {
  return (
    <>
      <PageHero
        eyebrow="Journal"
        title={<>Stories, Events<br />&amp; What's New</>}
        description="Chef specials, event highlights, press mentions, and the latest from The Off White."
        image={IMG.story}
        crumb="Journal"
      />

      <section className="bg-[var(--cream)] py-24 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
            {posts.map((post, i) => (
              <Reveal key={post.title} delay={i * 0.08}>
                <article className="group gold-glow-hover">
                  <div className="overflow-hidden aspect-[16/10]">
                    <img
                      src={post.img}
                      alt={post.title}
                      className="h-full w-full object-cover transition-transform duration-[1s] group-hover:scale-[1.05]"
                      loading="lazy"
                    />
                  </div>
                  <div className="pt-6">
                    <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[var(--gold)] font-medium">
                      <span>{post.category}</span>
                      <span className="text-[var(--border)]">·</span>
                      <span className="text-[var(--ink-muted)] font-light">{post.date}</span>
                    </div>
                    <h2 className="mt-3 text-2xl text-[var(--ink)] font-normal group-hover:text-[var(--cocoa)] transition-colors">
                      {post.title}
                    </h2>
                    <p className="mt-3 text-[var(--ink-muted)] font-light leading-[1.85]">{post.excerpt}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16 text-center">
            <p className="text-[var(--ink-muted)] font-light italic">More stories coming soon.</p>
            <Link to="/contact" className="btn-outline mt-6 inline-flex">Get in Touch</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
