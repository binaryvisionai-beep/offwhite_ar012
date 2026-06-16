import { cn } from "@/lib/utils";

export function ScriptLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("font-script text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.05] text-[var(--ink)]", className)}>
      {children}
    </p>
  );
}
