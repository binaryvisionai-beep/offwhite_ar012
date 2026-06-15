import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/sections/Hero";
import { Story } from "@/components/sections/Story";
import { Dishes } from "@/components/sections/Dishes";
import { Space } from "@/components/sections/Space";
import { MenuAndReserve } from "@/components/sections/MenuAndReserve";
import { Testimonials } from "@/components/sections/Testimonials";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Off White — Fine Dining, Crafted Cocktails, Mediterranean Soul" },
      { name: "description", content: "Where architecture meets cuisine. Luxury Mediterranean restaurant in Candolim, Goa. Reserve your table for an unforgettable experience." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <Story />
      <Dishes />
      <Space />
      <MenuAndReserve />
      <Testimonials />
    </>
  );
}
