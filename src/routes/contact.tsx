import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Phone, Mail, MapPin, Clock, Instagram, Facebook, Check, Loader2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ReservationForm } from "@/components/ReservationForm";
import { SITE, AMENITIES } from "@/lib/site-data";
import { IMG } from "@/lib/images";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Location — The Off White Bar & Grill" },
      { name: "description", content: "Visit us at Sitara Building, Navelim, Margao. Phone, WhatsApp, email, hours, and directions." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  useEffect(() => {
    const h = window.location.hash.replace("#", "");
    if (!h) return;
    requestAnimationFrame(() => {
      document.getElementById(h)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Contact / Location"
        title={<>We'd Love<br />To Hear From You</>}
        description="For reservations, private events, or directions — reach us in whichever way feels easiest."
        image={IMG.interior}
        crumb="Contact"
      />

      <section className="bg-[var(--cream)] py-24 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                icon: MapPin,
                title: "Visit",
                lines: [SITE.address.line1, SITE.address.line2, SITE.address.city],
                action: { label: "Get Directions", href: SITE.mapsUrl },
              },
              {
                icon: Phone,
                title: "Reservations",
                lines: [SITE.phone, "Mon – Sun · 10:00 – 22:00"],
                action: { label: "WhatsApp", href: `https://wa.me/${SITE.whatsapp}` },
              },
              {
                icon: Mail,
                title: "Email",
                lines: [SITE.email, SITE.eventsEmail],
                action: { label: "Email Us", href: `mailto:${SITE.email}` },
              },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i * 0.08}>
                <div className="h-full bg-[var(--cream-warm)] p-10 border border-[var(--border)]/60 gold-glow-hover">
                  <c.icon size={20} className="text-[var(--gold)]" />
                  <h3 className="mt-6 text-2xl text-[var(--ink)] font-normal">{c.title}</h3>
                  <div className="mt-4 space-y-1 text-[var(--ink-muted)] text-[15px] leading-[1.85] font-light">
                    {c.lines.map((l) => <div key={l}>{l}</div>)}
                  </div>
                  <a href={c.action.href} target={c.action.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="mt-6 inline-block text-[11px] uppercase tracking-[0.24em] text-[var(--cocoa)] border-b border-[var(--cocoa)]/40 pb-0.5 hover:border-[var(--cocoa)]">
                    {c.action.label}
                  </a>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[var(--cream-warm)] px-8 lg:px-12 py-10 items-center border border-[var(--border)]/60">
              <div className="flex items-start gap-4">
                <Clock size={22} className="text-[var(--gold)] mt-1" />
                <div>
                  <h4 className="text-[11px] uppercase tracking-[0.24em] font-medium text-[var(--ink)]">Opening Hours</h4>
                  <div className="mt-3 text-[var(--ink-muted)] text-[15px] leading-[1.9] font-light">
                    <div>Mon – Thu · <span className="text-[var(--ink)]">{SITE.hours.weekday}</span></div>
                    <div>Fri – Sun · <span className="text-[var(--ink)]">{SITE.hours.weekend}</span></div>
                    <p className="mt-2 text-[13px]">{SITE.hours.kitchen}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4 justify-center md:justify-end">
                <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-[var(--ink-muted)] hover:text-[var(--gold)]"><Instagram size={20} /></a>
                <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-[var(--ink-muted)] hover:text-[var(--gold)]"><Facebook size={20} /></a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[var(--cream-warm)] py-24 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <Reveal>
            <p className="label-eyebrow">Find Us</p>
            <h2 className="mt-4 heading-section text-[clamp(1.8rem,3vw,2.6rem)]">How to Reach</h2>
            <p className="mt-6 text-[var(--ink-muted)] font-light leading-[1.9]">
              Located on the 4th Floor of Sitara Building in Navelim, Margao. Ample parking available.
              Elevator access to Level 4 and Level 5.
            </p>
            <ul className="mt-6 space-y-2">
              {AMENITIES.map((a) => (
                <li key={a} className="text-[var(--ink-muted)] font-light flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-[var(--gold)]" />{a}
                </li>
              ))}
            </ul>
            <div className="mt-8 aspect-video overflow-hidden border border-[var(--border)] gold-glow">
              <iframe title="The Off White map" src={SITE.mapsEmbed} className="h-full w-full" loading="lazy" />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div id="contact-form">
              <p className="label-eyebrow">Get in Touch</p>
              <h2 className="mt-4 heading-section text-[clamp(1.8rem,3vw,2.6rem)]">Send a Message</h2>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="reserve" className="bg-[var(--cream)] py-24 lg:py-28">
        <div className="mx-auto max-w-[800px] px-6 lg:px-10">
          <Reveal className="text-center mb-10">
            <p className="label-eyebrow">Reservations</p>
            <h2 className="mt-4 heading-section text-[clamp(1.8rem,3vw,2.4rem)]">Book Your Table</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="bg-[var(--cream-warm)] p-8 lg:p-10 border border-[var(--border)]/60 gold-glow">
              <ReservationForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [data, setData] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

  const set = (k: keyof typeof data) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setData((d) => ({ ...d, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!data.name || !data.email || !data.message) {
      setStatus("error");
      return;
    }
    setStatus("loading");
    const subject = encodeURIComponent(data.subject || `Contact from ${data.name}`);
    const body = encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nSubject: ${data.subject || "General enquiry"}\n\n${data.message}`);
    setTimeout(() => {
      window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
      setStatus("success");
    }, 600);
  };

  const inputCls = "w-full bg-white/60 border border-[var(--border)] px-4 py-3.5 text-[15px] outline-none focus:border-[var(--gold)] font-light";

  if (status === "success") {
    return (
      <div className="mt-8 text-center py-8">
        <Check className="mx-auto text-[var(--cocoa)]" size={28} />
        <p className="mt-4 text-[var(--ink-muted)] font-light">Your email client should open shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mt-8 space-y-4">
      <input className={inputCls} placeholder="Your Name" value={data.name} onChange={set("name")} />
      <input className={inputCls} type="email" placeholder="Email" value={data.email} onChange={set("email")} />
      <input className={inputCls} placeholder="Phone (optional)" value={data.phone} onChange={set("phone")} />
      <input className={inputCls} placeholder="Subject" value={data.subject} onChange={set("subject")} />
      <textarea className={inputCls + " min-h-[120px] resize-none"} placeholder="Your message" value={data.message} onChange={set("message")} />
      {status === "error" && <p className="text-sm text-[var(--cocoa-dark)]">Please fill in required fields.</p>}
      <button type="submit" disabled={status === "loading"} className="btn-gold w-full py-4">
        {status === "loading" ? <Loader2 className="mx-auto animate-spin" size={18} /> : "Send Message"}
      </button>
    </form>
  );
}
