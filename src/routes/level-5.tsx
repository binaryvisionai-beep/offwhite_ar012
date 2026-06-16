import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { IMG, PAGE_HERO } from "@/lib/images";
import { SITE, LEVEL5_CAPACITY } from "@/lib/site-data";
import { Users, ArrowUpDown, Wine, Mic, Loader2, Check } from "lucide-react";

export const Route = createFileRoute("/level-5")({
  head: () => ({
    meta: [
      { title: "Level 5 — Events & Parties | The Off White" },
      { name: "description", content: `Double-ceiling events venue for up to ${LEVEL5_CAPACITY} guests. Birthdays, corporate events, themed nights & private dining in South Goa.` },
    ],
  }),
  component: Level5Page,
});

const eventTypes = [
  "Birthday Celebrations",
  "Corporate Events",
  "Themed Nights",
  "Brunch Parties",
  "Luncheon Events",
  "Private Dining",
  "Wedding Receptions",
  "Product Launches",
];

const amenities = [
  { icon: Users, title: `${LEVEL5_CAPACITY} Guests`, sub: "Capacity" },
  { icon: ArrowUpDown, title: "Double Ceiling", sub: "Grand Volume" },
  { icon: Wine, title: "Private Bar", sub: "Full Service" },
  { icon: Mic, title: "AV Ready", sub: "Sound & Projection" },
];

const packages = [
  { name: "Intimate Celebration", guests: "Up to 20", includes: "Custom menu · Welcome drinks · Dedicated host · 4-hour venue" },
  { name: "Grand Soirée", guests: "Up to 35", includes: "Full buffet or plated service · Bar package · Decor coordination · AV setup" },
  { name: "Corporate Experience", guests: "Up to 50", includes: "Presentation-ready AV · Coffee breaks · Custom branding · Full bar service" },
];

function Level5Page() {
  return (
    <>
      <PageHero
        eyebrow="Level 5"
        title={<>Events &amp;<br />Parties</>}
        description={`A double-ceiling venue for up to ${LEVEL5_CAPACITY} guests — transformable for galas, celebrations, and unforgettable private events.`}
        image={PAGE_HERO.level5}
        crumb="Level 5"
      />

      <section className="bg-[var(--cream)] py-24 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="label-eyebrow">The Venue</p>
            <h2 className="mt-4 heading-section text-[clamp(2rem,3.6vw,3rem)]">Grand. Airy. Unforgettable.</h2>
            <p className="mt-6 text-[var(--ink-muted)] font-light text-[17px] leading-[1.9]">
              Level 5 is The Off White&apos;s dedicated events floor — a versatile space with double-height ceilings,
              private bar, AV capabilities, and fully customisable layouts for every occasion.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {amenities.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.08}>
                <div className="text-center p-6 border border-[var(--border)]/60 bg-[var(--cream-warm)]">
                  <a.icon size={24} className="mx-auto text-[var(--gold)]" strokeWidth={1.2} />
                  <h3 className="mt-4 text-lg text-[var(--ink)]">{a.title}</h3>
                  <p className="mt-1 text-[13px] text-[var(--ink-muted)] font-light">{a.sub}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gold-texture py-24 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="label-eyebrow">Packages</p>
            <h2 className="mt-4 heading-section text-[clamp(1.8rem,3vw,2.6rem)]">Curated Event Packages</h2>
            <p className="mt-5 text-[var(--ink-muted)] font-light leading-[1.9]">Every package is fully customisable — menus, decor, and bar service tailored to your occasion.</p>
          </Reveal>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            {packages.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.08}>
                <div className="h-full p-8 bg-[var(--cream)] border border-[var(--border)]/60 gold-glow-hover">
                  <h3 className="text-xl text-[var(--ink)]">{p.name}</h3>
                  <p className="mt-2 text-[13px] uppercase tracking-[0.18em] text-[var(--gold)]">{p.guests} guests</p>
                  <p className="mt-5 text-[var(--ink-muted)] font-light leading-[1.85]">{p.includes}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--cream-warm)] py-24 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-14">
          <Reveal>
            <p className="label-eyebrow">Event Types</p>
            <h2 className="mt-4 heading-section text-[clamp(1.8rem,3vw,2.6rem)]">Every Celebration, Elevated</h2>
            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {eventTypes.map((t) => (
                <li key={t} className="flex items-center gap-3 text-[var(--ink-muted)] font-light">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--gold)]" />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[var(--ink-muted)] font-light leading-[1.85]">
              Packages include custom menus, decor coordination, dedicated service staff, and full bar service.
              Floor plans and AV setup available on request.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <EventInquiryForm />
          </Reveal>
        </div>
      </section>

      <section className="bg-[var(--cream)] py-20 text-center">
        <Reveal className="mx-auto max-w-xl px-6">
          <h2 className="heading-section text-[clamp(1.8rem,3vw,2.4rem)]">Plan Your Event</h2>
          <p className="mt-4 text-[var(--ink-muted)] font-light">Speak with our events team directly on WhatsApp.</p>
          <a
            href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Hi, I'd like to enquire about a Level 5 event at The Off White.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold mt-8 inline-flex"
          >
            WhatsApp Events Team
          </a>
        </Reveal>
      </section>
    </>
  );
}

function EventInquiryForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [data, setData] = useState({ name: "", phone: "", email: "", date: "", guests: "", budget: "", type: "", message: "" });

  const set = (k: keyof typeof data) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setData((d) => ({ ...d, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!data.name || !data.phone || !data.date || !data.guests) {
      setStatus("error");
      return;
    }
    setStatus("loading");
    const msg = encodeURIComponent(
      `Level 5 Event Inquiry\n\nName: ${data.name}\nPhone: ${data.phone}\nEmail: ${data.email || "Not provided"}\nDate: ${data.date}\nGuests: ${data.guests}\nBudget: ${data.budget || "Not specified"}\nEvent Type: ${data.type || "Not specified"}\nMessage: ${data.message || "None"}`,
    );
    setTimeout(() => {
      window.open(`https://wa.me/${SITE.whatsapp}?text=${msg}`, "_blank");
      setStatus("success");
    }, 800);
  };

  const inputCls = "w-full bg-white/60 border border-[var(--border)] px-4 py-3.5 text-[15px] text-[var(--ink)] placeholder:text-[var(--ink-muted)]/70 outline-none focus:border-[var(--gold)] font-light";

  if (status === "success") {
    return (
      <div className="bg-[var(--cream)] p-8 border border-[var(--border)] text-center">
        <Check className="mx-auto text-[var(--cocoa)]" size={32} />
        <h3 className="mt-4 text-xl italic">Inquiry Sent</h3>
        <p className="mt-2 text-[var(--ink-muted)] font-light">Our events team will respond shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="bg-[var(--cream)] p-8 lg:p-10 border border-[var(--border)] gold-glow space-y-4">
      <h3 className="heading-section text-2xl mb-2">Event Inquiry</h3>
      <input className={inputCls} placeholder="Your Name" value={data.name} onChange={set("name")} />
      <input className={inputCls} placeholder="Phone Number" value={data.phone} onChange={set("phone")} />
      <input className={inputCls} type="email" placeholder="Email (optional)" value={data.email} onChange={set("email")} />
      <div className="grid grid-cols-2 gap-4">
        <input type="date" className={inputCls} value={data.date} onChange={set("date")} />
        <input type="number" min={1} max={50} className={inputCls} placeholder="Guests" value={data.guests} onChange={set("guests")} />
      </div>
      <input className={inputCls} placeholder="Estimated Budget (optional)" value={data.budget} onChange={set("budget")} />
      <select className={inputCls} value={data.type} onChange={set("type")}>
        <option value="">Event Type</option>
        {eventTypes.map((t) => <option key={t} value={t}>{t}</option>)}
      </select>
      <textarea className={inputCls + " min-h-[80px] resize-none"} placeholder="Tell us about your event" value={data.message} onChange={set("message")} />
      {status === "error" && <p className="text-sm text-[var(--cocoa-dark)]">Please fill in required fields.</p>}
      <button type="submit" disabled={status === "loading"} className="w-full btn-gold py-4">
        {status === "loading" ? <Loader2 className="mx-auto animate-spin" size={18} /> : "Send Inquiry"}
      </button>
    </form>
  );
}
