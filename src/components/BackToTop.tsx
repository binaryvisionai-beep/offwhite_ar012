import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-[7.25rem] right-6 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--gold)]/40 bg-[var(--ivory)]/92 text-[var(--cocoa)] shadow-[var(--lux-shadow)] backdrop-blur-sm transition-transform hover:-translate-y-0.5"
    >
      <ChevronUp size={18} strokeWidth={1.5} />
    </button>
  );
}
