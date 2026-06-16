import { Link } from "@tanstack/react-router";
import { Logo } from "@/components/Logo";
import { TornDivider } from "@/components/luxury/TornDivider";
import { Instagram, Facebook, Phone, Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import { SITE, NAV } from "@/lib/site-data";

const FOOTER_LINKS = NAV.filter((n) => n.to !== "/");

export function Footer() {
  return (
    <footer className="relative bg-[var(--footer-bg)] text-[var(--cream)] pt-20 pb-6 safe-pb safe-pl safe-pr">
      <TornDivider color="var(--footer-bg)" flip className="absolute -top-5 left-0" />
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-8">
        <div className="sm:col-span-2 lg:col-span-2">
          <Logo light size="md" />
          <p className="mt-5 text-[15px] text-[var(--cream)]/70 leading-relaxed font-light">
            Global Flavours. Timeless Experiences.<br />
            Fine Dining · Events · South Goa
          </p>
          <div className="mt-5 flex items-center gap-4">
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-[var(--cream)]/70 hover:text-[var(--gold-light)] transition-colors">
              <Instagram size={18} />
            </a>
            <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-[var(--cream)]/70 hover:text-[var(--gold-light)] transition-colors">
              <Facebook size={18} />
            </a>
            <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="text-[var(--cream)]/70 hover:text-[var(--gold-light)] transition-colors">
              <MessageCircle size={18} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-[11px] uppercase tracking-[0.24em] font-medium text-[var(--gold-light)]">Quick Links</h4>
          <ul className="mt-5 space-y-3 text-[15px] text-[var(--cream)]/70 font-light">
            {FOOTER_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-[var(--gold-light)] transition-colors">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-[11px] uppercase tracking-[0.24em] font-medium text-[var(--gold-light)]">Opening Hours</h4>
          <ul className="mt-5 space-y-3 text-[15px] text-[var(--cream)]/70 font-light">
            <li className="flex items-start gap-2">
              <Clock size={14} className="mt-1 shrink-0" />
              <span>Mon–Thu: {SITE.hours.weekday}</span>
            </li>
            <li className="flex items-start gap-2">
              <Clock size={14} className="mt-1 shrink-0" />
              <span>Fri–Sun: {SITE.hours.weekend}</span>
            </li>
            <li className="text-[13px] text-[var(--cream)]/55">{SITE.hours.kitchen}</li>
          </ul>
        </div>

        <div>
          <h4 className="text-[11px] uppercase tracking-[0.24em] font-medium text-[var(--gold-light)]">Contact</h4>
          <ul className="mt-5 space-y-3 text-[15px] text-[var(--cream)]/70 font-light">
            <li className="flex items-start gap-2">
              <Phone size={14} className="mt-1 shrink-0" />
              <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="hover:text-[var(--gold-light)] transition-colors">{SITE.phone}</a>
            </li>
            <li className="flex items-start gap-2">
              <Mail size={14} className="mt-1 shrink-0" />
              <a href={`mailto:${SITE.email}`} className="hover:text-[var(--gold-light)] transition-colors">{SITE.email}</a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={14} className="mt-1 shrink-0" />
              <span>{SITE.address.full}</span>
            </li>
          </ul>
        </div>

        <div className="sm:col-span-2 lg:col-span-1">
          <h4 className="text-[11px] uppercase tracking-[0.24em] font-medium text-[var(--gold-light)]">Find Us</h4>
          <div className="mt-5 aspect-[4/3] w-full overflow-hidden border border-[var(--cream)]/10">
            <iframe
              title="Map"
              src={SITE.mapsEmbed}
              className="h-full w-full grayscale-[30%] opacity-90"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 mt-12 pt-6 border-t border-[var(--cream)]/10 flex flex-col md:flex-row items-center justify-between gap-3 text-[13px] text-[var(--cream)]/50 font-light">
        <p>© {new Date().getFullYear()} The Off White Bar &amp; Grill. All rights reserved.</p>
        <div className="flex gap-5">
          <Link to="/privacy" className="hover:text-[var(--gold-light)] transition-colors">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-[var(--gold-light)] transition-colors">Terms &amp; Conditions</Link>
        </div>
      </div>
    </footer>
  );
}
