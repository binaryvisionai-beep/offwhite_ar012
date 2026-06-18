import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { NAV } from "@/lib/site-data";
import { UI } from "@/lib/images";
import { EASE_LUXURY } from "@/lib/motion";
import { useSidebar } from "@/hooks/use-sidebar";
import { SiteHeader } from "@/components/layout/SiteHeader";

const SIDEBAR_TOP = "top-[6rem] sm:top-[6.5rem] lg:top-[7rem]";

function SidebarFrame({ children, onClose }: { children: React.ReactNode; onClose?: () => void }) {
  return (
    <div className="relative h-full w-full min-h-0 flex justify-start">
      <div className="relative h-full w-[min(400px,100%)] max-w-[400px] -ml-1">
        <img
          src={UI.sidebar}
          alt=""
          className="sidebar-frame-img pointer-events-none absolute inset-0 h-full w-full object-cover object-top select-none"
          aria-hidden
        />

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="sidebar-collapse-btn absolute z-30 left-0 top-1/2 -translate-y-1/2 -translate-x-[18%]"
          >
            <ChevronLeft size={18} strokeWidth={1.5} />
          </button>
        )}

        <div className="relative z-10 flex flex-col h-full min-h-0 pt-[4.5rem] pb-[4rem] pl-7 pr-8 sm:pl-8 sm:pr-9">
          {children}
        </div>
      </div>
    </div>
  );
}

function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <nav
      aria-label="Main navigation"
      className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden sidebar-scroll sidebar-scroll-left pl-1 -ml-1"
    >
      <ul className="space-y-0.5">
        {NAV.map((item, i) => {
          const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
          const sub = "sub" in item ? item.sub : undefined;
          return (
            <motion.li
              key={item.to}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.04 * i, duration: 0.5, ease: EASE_LUXURY }}
            >
              <Link
                to={item.to}
                onClick={onNavigate}
                className={`group relative block px-3 py-2.5 transition-colors duration-400 text-center ${
                  active ? "text-[var(--cocoa)]" : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                <span className={`block text-[15px] sm:text-[16px] tracking-[0.03em] leading-snug ${active ? "font-normal" : "font-light"}`}>
                  {item.label}
                </span>
                {sub && (
                  <span className="mt-0.5 block text-[8px] uppercase tracking-[0.2em] text-[var(--gold)]/80 leading-tight">
                    {sub}
                  </span>
                )}
                {active && (
                  <span className="mx-auto mt-1.5 block h-px w-8 bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent" />
                )}
              </Link>
            </motion.li>
          );
        })}
      </ul>
    </nav>
  );
}

function SidebarOpenTab() {
  const { collapsed, setCollapsed } = useSidebar();
  if (!collapsed) return null;

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      onClick={() => setCollapsed(false)}
      aria-label="Open sidebar"
      className={`sidebar-open-tab hidden lg:flex fixed left-0 ${SIDEBAR_TOP} z-50 translate-y-0`}
    >
      <ChevronRight size={18} strokeWidth={1.5} />
    </motion.button>
  );
}

export function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { collapsed, setCollapsed } = useSidebar();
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

  const asideClass = `fixed left-0 bottom-0 z-50 w-[min(400px,92vw)] flex-col pointer-events-none bg-transparent ${SIDEBAR_TOP}`;

  return (
    <>
      <SiteHeader mobileMenuOpen={mobileOpen} onToggleMenu={() => setMobileOpen((v) => !v)} />

      <motion.aside
        initial={false}
        animate={{ x: collapsed ? "-100%" : 0 }}
        transition={{ duration: 0.55, ease: EASE_LUXURY }}
        className={`hidden lg:flex ${asideClass}`}
      >
        <div className="pointer-events-auto h-full w-full">
          <SidebarFrame onClose={() => setCollapsed(true)}>
            <SidebarNav />
          </SidebarFrame>
        </div>
      </motion.aside>

      <SidebarOpenTab />

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 z-40 bg-[var(--charcoal-warm)]/40 backdrop-blur-[2px]"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 32, stiffness: 300 }}
              className={`lg:hidden ${asideClass} w-[min(400px,94vw)]`}
            >
              <SidebarFrame onClose={() => setMobileOpen(false)}>
                <SidebarNav onNavigate={() => setMobileOpen(false)} />
              </SidebarFrame>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
