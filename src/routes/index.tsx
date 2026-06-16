import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/sections/Hero";
import { HomeCtaStrip } from "@/components/sections/HomeCtaStrip";
import { Story } from "@/components/sections/Story";
import { Dishes } from "@/components/sections/Dishes";
import { Atmosphere } from "@/components/sections/Atmosphere";
import { Levels } from "@/components/sections/Levels";
import { ReserveSection } from "@/components/sections/ReserveSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { LivingWall } from "@/components/sections/LivingWall";
import { LocationSection } from "@/components/sections/LocationSection";
import { SectionNav } from "@/components/layout/SectionNav";
import { SITE } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Off White Bar & Grill — Fine Dining & Events in South Goa" },
      {
        name: "description",
        content: SITE.description,
      },
      { name: "keywords", content: "fine dining Navelim Goa, events venue South Goa, best restaurant Margao, Level 4 fine dining, Level 5 events" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <SectionNav />
      <Hero />
      <HomeCtaStrip />
      <Story />
      <Dishes />
      <Atmosphere />
      <Levels />
      <ReserveSection />
      <Testimonials />
      <LivingWall />
      <LocationSection />
    </>
  );
}
