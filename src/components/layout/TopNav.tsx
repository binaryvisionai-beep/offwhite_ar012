import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link, useRouterState } from "@tanstack/react-router";
import { NAV } from "@/lib/site-data";
import { LuxButton } from "@/components/luxury/LuxButton";

export function TopNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!isHome) return;
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  if (!isHome) return null;

  const solid = scrolled;

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.2, duration: 0.9 }}
      className={`fixed top-0 right-0 z-40 hidden lg:block transition-all duration-700 left-0 pl-[var(--sidebar-width)] ${
        solid
          ? "bg-[var(--ivory)]/90 backdrop-blur-xl border-b border-[var(--border)]/40 shadow-[0_8px_40px_-20px_rgba(43,33,24,0.15)]"
          : "bg-transparent"
      }`}
    >
      <div className="flex items-center justify-between px-8 xl:px-12 py-4">
        <nav className="flex items-center gap-6 xl:gap-8" aria-label="Top navigation">
          {NAV.slice(0, 6).map((item) => {
            const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                data-cursor="hover"
                className={`relative text-[13px] tracking-[0.06em] font-light transition-colors duration-500 lux-nav-link ${
                  active
                    ? "text-[var(--cocoa)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                {item.label}
                {active && <span className="lux-nav-indicator" />}
              </Link>
            );
          })}
        </nav>
        <LuxButton to="/reservations" variant={solid ? "gold" : "outline"} className="!py-3 !px-6">
          Reserve a Table
        </LuxButton>
      </div>
    </motion.header>
  );
}
