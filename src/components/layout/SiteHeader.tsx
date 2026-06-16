import { Menu, X } from "lucide-react";
import { Logo } from "@/components/Logo";

type SiteHeaderProps = {
  mobileMenuOpen?: boolean;
  onToggleMenu?: () => void;
};

export function SiteHeader({ mobileMenuOpen, onToggleMenu }: SiteHeaderProps) {
  return (
    <header className="fixed top-0 left-0 z-[60] flex items-start justify-between px-3 py-1.5 sm:px-4 sm:py-2 lg:px-5 pointer-events-none bg-transparent">
      <Logo size="lg" className="pointer-events-auto shrink-0 max-w-[min(260px,62vw)] sm:max-w-[300px]" />
      {onToggleMenu && (
        <button
          type="button"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          onClick={onToggleMenu}
          className="lg:hidden pointer-events-auto p-2.5 text-[var(--ink)] hover:text-[var(--cocoa)] transition-colors rounded-sm bg-[var(--ivory)]/75 backdrop-blur-sm border border-[var(--border)]/50"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      )}
    </header>
  );
}
