import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Instagram, Facebook, Check, Loader2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Eyebrow } from "@/components/Eyebrow";
import { MenuAndReserve } from "@/components/sections/MenuAndReserve";
import niche from "@/assets/niche.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Reservations — The Off White" },
      { name: "description", content: "Reserve a table, plan a private event, or visit us in Candolim, Goa." },
      { property: "og:title", content: "Contact — The Off White" },
      { property: "og:description", content: "Reserve, enquire, or stop by." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  // Smooth-scroll to hash on load (e.g. /contact#reserve)
  useEffect(() => {
    const h = window.location.hash.replace("#", "");
    if (!h) return;
    requestAnimationFrame(() => {
      const el = document.getElementById(h);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Say hello.<br />We're listening.</>}
        description="For reservations, private dining or simply directions — reach us in whichever way feels easiest."
        image={niche}
        crumb="Contact"
      />

      {/* Info cards */}
      <section className="bg-[var(--cream)] py-24 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {[
              { icon: MapPin, title: "Visit", lines: ["The Off White Bar & Grill", "2nd Floor, La Atrium", "Candolim, Goa — 403515"] },
              { icon: Phone, title: "Reservations", lines: ["+91 12345 67890", "Mon – Sun · 10:00 – 22:00"], action: { label: "Call now", href: "tel:+911234567890" } },
              { icon: Mail, title: "Write to us", lines: ["hello@theoffwhite.com", "events@theoffwhite.com"], action: { label: "Email", href: "mailto:hello@theoffwhite.com" } },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i * 0.08}>
                <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.5 }} className="h-full bg-[var(--cream-warm)] p-10 rounded-sm border border-[var(--border)]/60">
                  <div className="w-12 h-12 rounded-full bg-[var(--cocoa)]/10 text-[var(--cocoa)] flex items-center justify-center">
                    <c.icon size={18} />
                  </div>
                  <h3 className="mt-6 text-2xl text-[var(--ink)]">{c.title}</h3>
                  <div className="mt-4 space-y-1 text-[var(--ink-muted)] text-[15px] leading-[1.85]">
                    {c.lines.map((l) => <div key={l}>{l}</div>)}
                  </div>
                  {c.action && (
                    <a href={c.action.href} className="mt-6 inline-block text-[11px] uppercase tracking-[0.24em] text-[var(--cocoa)] border-b border-[var(--cocoa)]/40 pb-0.5 hover:border-[var(--cocoa)]">
                      {c.action.label}
                    </a>
                  )}
                </motion.div>
              </Reveal>
            ))}
          </div>

          {/* Hours + socials strip */}
          <Reveal className="mt-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#EFE3D1] rounded-sm px-8 lg:px-12 py-10 items-center">
              <div className="flex items-start gap-4">
                <Clock size={22} className="text-[var(--cocoa)] mt-1" />
                <div>
                  <h4 className="text-[11px] uppercase tracking-[0.24em] font-semibold text-[var(--ink)]">Opening Hours</h4>
                  <div className="mt-3 text-[var(--ink-muted)] text-[15px] leading-[1.9]">
                    <div>Mon – Thu · <span className="text-[var(--ink)]">12:00 PM – 11:00 PM</span></div>
                    <div>Fri – Sun · <span className="text-[var(--ink)]">12:00 PM – 12:00 AM</span></div>
                  </div>
                </div>
              </div>
              <div className="flex md:justify-end items-center gap-4 text-[var(--ink)]">
                <span className="text-[11px] uppercase tracking-[0.24em] text-[var(--ink-muted)]">Follow</span>
                <a aria-label="Instagram" href="#" className="p-2 rounded-full hover:bg-white/60 transition-colors"><Instagram size={18} /></a>
                <a aria-label="Facebook" href="#" className="p-2 rounded-full hover:bg-white/60 transition-colors"><Facebook size={18} /></a>
                <a aria-label="TripAdvisor" href="#" className="text-[11px] tracking-widest font-bold px-2 py-1 hover:bg-white/60 rounded">TA</a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Reservation (reuse) */}
      <MenuAndReserve />

      {/* Enquiry form */}
      <section id="enquire" className="bg-[var(--cream-warm)] py-24 lg:py-32 scroll-mt-24">
        <div className="mx-auto max-w-[1100px] px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-16 items-start">
          <Reveal>
            <Eyebrow>Private Enquiry</Eyebrow>
            <h2 className="mt-4 text-[clamp(1.8rem,3vw,2.6rem)] text-[var(--ink)] leading-[1.1]">
              Hosting something<br />special?
            </h2>
            <p className="mt-6 text-[var(--ink-muted)] leading-[1.9]">
              Tell us about your occasion — date, guest count, and the mood you're after. Our team will respond within 24 hours
              with a proposal tailored to you.
            </p>
            <div className="mt-8 space-y-3 text-[var(--ink-muted)] text-sm">
              <div className="flex items-center gap-2"><Mail size={14} className="text-[var(--cocoa)]" /> events@theoffwhite.com</div>
              <div className="flex items-center gap-2"><Phone size={14} className="text-[var(--cocoa)]" /> +91 12345 67890</div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <EnquiryForm />
          </Reveal>
        </div>
      </section>

      {/* Map */}
      <section className="bg-[var(--cream)] pb-24">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <Reveal>
            <div className="aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden rounded-sm border border-[var(--border)] shadow-[0_30px_80px_-40px_rgba(43,33,24,0.35)]">
              <iframe
                title="The Off White on map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=73.7551%2C15.5111%2C73.7751%2C15.5311&layer=mapnik&marker=15.5211%2C73.7651"
                className="h-full w-full"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function EnquiryForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [data, setData] = useState({ name: "", email: "", type: "", date: "", guests: "", message: "" });

  const set = (k: keyof typeof data) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setData((d) => ({ ...d, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!data.name || !data.email || !data.type || !data.message) { setStatus("error"); return; }
    setStatus("loading");
    setTimeout(() => setStatus("success"), 1400);
  };

  const cls = "w-full bg-[var(--cream)] border border-[var(--border)] px-4 py-3.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/80 outline-none focus:border-[var(--cocoa)] transition-colors";

  if (status === "success") {
    return (
      <div className="bg-[var(--cream)] arch-top px-8 py-14 text-center shadow-[0_30px_80px_-40px_rgba(43,33,24,0.45)]">
        <div className="w-14 h-14 mx-auto rounded-full bg-[var(--cocoa)] flex items-center justify-center text-white"><Check /></div>
        <h3 className="mt-5 text-2xl text-[var(--ink)]">Enquiry Received</h3>
        <p className="mt-2 text-sm text-[var(--ink-muted)] max-w-sm mx-auto">Thank you, {data.name}. Our events team will be in touch within 24 hours.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="bg-[var(--cream)] arch-top px-7 lg:px-10 py-10 lg:py-12 space-y-4 shadow-[0_30px_80px_-40px_rgba(43,33,24,0.45)]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input className={cls} placeholder="Your Name" value={data.name} onChange={set("name")} />
        <input className={cls} placeholder="Email" type="email" value={data.email} onChange={set("email")} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <select className={cls + " appearance-none"} value={data.type} onChange={set("type")}>
          <option value="">Occasion</option>
          <option>Private Dining</option>
          <option>Celebration</option>
          <option>Wine Evening</option>
          <option>Venue Buyout</option>
          <option>Other</option>
        </select>
        <input type="date" className={cls} value={data.date} onChange={set("date")} />
      </div>
      <select className={cls + " appearance-none"} value={data.guests} onChange={set("guests")}>
        <option value="">Approx. guests</option>
        {["2 – 6","6 – 12","12 – 20","20 – 40","40 – 90","Full buyout"].map(g => <option key={g}>{g}</option>)}
      </select>
      <textarea rows={5} className={cls} placeholder="Tell us a little about what you're planning…" value={data.message} onChange={set("message")} />

      {status === "error" && <p className="text-sm text-[var(--cocoa-dark)]">Please complete name, email, occasion and a short message.</p>}

      <button disabled={status === "loading"} className="w-full inline-flex items-center justify-center gap-2 bg-[var(--cocoa)] hover:bg-[var(--cocoa-dark)] text-white py-4 text-xs uppercase tracking-[0.28em] font-semibold transition-colors disabled:opacity-70">
        {status === "loading" ? <><Loader2 size={16} className="animate-spin" /> Sending…</> : "Send Enquiry"}
      </button>
    </form>
  );
}
