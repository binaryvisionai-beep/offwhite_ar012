import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, Instagram, Facebook, Phone } from "lucide-react";
import { Logo } from "@/components/Logo";
import { LuxButton } from "@/components/luxury/LuxButton";
import { NAV, SITE } from "@/lib/site-data";
import { IMG } from "@/lib/images";
import { EASE_LUXURY } from "@/lib/motion";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE_LUXURY }}
        className="px-6 pt-8 pb-4"
      >
        <Logo size="lg" />
      </motion.div>

      <nav className="flex-1 px-3 py-2 sidebar-scroll overflow-y-auto" aria-label="Main navigation">
        <ul className="space-y-1">
          {NAV.map((item, i) => {
            const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
            const sub = "sub" in item ? item.sub : undefined;
            return (
              <motion.li
                key={item.to}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * i, duration: 0.6, ease: EASE_LUXURY }}
              >
                <Link
                  to={item.to}
                  onClick={onNavigate}
                  data-cursor="hover"
                  className={`group relative block px-4 py-3 transition-all duration-500 overflow-hidden ${
                    active
                      ? "text-[var(--cocoa)]"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  <span
                    className={`absolute inset-0 bg-[var(--cream)]/70 transition-transform duration-500 origin-left ${
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                  <span className={`relative block text-[15px] tracking-[0.04em] ${active ? "font-normal" : "font-light"}`}>
                    {item.label}
                  </span>
                  {sub && (
                    <span className="relative mt-0.5 block text-[9px] uppercase tracking-[0.22em] text-[var(--gold)]/75">
                      {sub}
                    </span>
                  )}
                  {active && (
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-[var(--gold)]" />
                  )}
                </Link>
              </motion.li>
            );
          })}
        </ul>
      </nav>

      <div className="px-6 py-5 space-y-3 border-t border-[var(--border)]/50">
        <LuxButton to="/reservations" variant="gold" className="w-full text-center" onClick={onNavigate}>
          Reserve a Table
        </LuxButton>
        <a
          href={`https://wa.me/${SITE.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onNavigate}
          data-cursor="hover"
          className="lux-btn lux-btn-outline w-full flex items-center justify-center gap-2 !py-3"
        >
          <WhatsAppIcon className="w-4 h-4" />
          WhatsApp Us
        </a>
        <a
          href={`tel:${SITE.phone.replace(/\s/g, "")}`}
          data-cursor="hover"
          className="flex items-center justify-center gap-2 text-[13px] text-[var(--ink-muted)] hover:text-[var(--cocoa)] transition-colors duration-400 py-1"
        >
          <Phone size={14} />
          {SITE.phone}
        </a>

        <div className="flex items-center justify-center gap-5 pt-2">
          <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" data-cursor="hover" className="text-[var(--ink-muted)] hover:text-[var(--gold)] transition-all duration-400 hover:scale-110">
            <Instagram size={18} />
          </a>
          <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" data-cursor="hover" className="text-[var(--ink-muted)] hover:text-[var(--gold)] transition-all duration-400 hover:scale-110">
            <Facebook size={18} />
          </a>
        </div>
      </div>

      <div className="px-6 pb-6">
        <div className="overflow-hidden arch-top lux-image-frame opacity-95">
          <img src={IMG.sidebarDeco} alt="" className="h-32 w-full object-cover lux-card-img" loading="lazy" />
        </div>
      </div>
    </>
  );
}

export function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <aside className="hidden lg:flex fixed inset-y-0 left-0 z-50 w-[var(--sidebar-width)] flex-col bg-linen border-r border-[var(--border)]/40 bg-grain safe-pt safe-pb shadow-[4px_0_40px_-20px_rgba(43,33,24,0.08)]">
        <SidebarContent />
      </aside>

      <header className="lg:hidden fixed inset-x-0 top-0 z-50 bg-[var(--ivory)]/92 backdrop-blur-xl border-b border-[var(--border)]/40 safe-pt shadow-[0_4px_30px_-10px_rgba(43,33,24,0.1)]">
        <div className="flex items-center justify-between px-5 py-3">
          <Logo size="sm" />
          <button
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((v) => !v)}
            data-cursor="hover"
            className="p-2.5 text-[var(--ink)] hover:text-[var(--cocoa)] transition-colors"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="lg:hidden fixed inset-0 z-40 bg-[var(--charcoal-warm)]/50 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 32, stiffness: 300 }}
              className="lg:hidden fixed inset-y-0 left-0 z-50 w-[min(320px,88vw)] flex flex-col bg-linen border-r border-[var(--border)] bg-grain safe-pt safe-pb"
            >
              <SidebarContent onNavigate={() => setMobileOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
