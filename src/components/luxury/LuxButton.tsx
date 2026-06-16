import { useRef, useState, type ReactNode, type MouseEvent } from "react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

type Variant = "gold" | "primary" | "outline" | "ghost-light" | "ghost";

type LuxButtonProps = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  to?: string;
  href?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
  external?: boolean;
};

const variantClass: Record<Variant, string> = {
  gold: "lux-btn lux-btn-gold",
  primary: "lux-btn lux-btn-primary",
  outline: "lux-btn lux-btn-outline",
  "ghost-light": "lux-btn lux-btn-ghost-light",
  ghost: "lux-btn lux-btn-ghost",
};

function RippleButton({
  children,
  variant = "gold",
  className,
  type = "button",
  disabled,
  onClick,
}: Omit<LuxButtonProps, "to" | "href" | "external">) {
  const ref = useRef<HTMLButtonElement>(null);
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([]);

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      const id = Date.now();
      setRipples((r) => [...r, { x: e.clientX - rect.left, y: e.clientY - rect.top, id }]);
      setTimeout(() => setRipples((r) => r.filter((x) => x.id !== id)), 700);
    }
    onClick?.(e);
  };

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      onClick={handleClick}
      className={cn(variantClass[variant], className)}
    >
      <span className="lux-btn-shine" aria-hidden />
      {ripples.map((r) => (
        <span
          key={r.id}
          className="lux-btn-ripple"
          style={{ left: r.x, top: r.y }}
          aria-hidden
        />
      ))}
      <span className="relative z-[1]">{children}</span>
    </button>
  );
}

export function LuxButton({
  children,
  variant = "gold",
  className,
  to,
  href,
  type,
  disabled,
  onClick,
  external,
}: LuxButtonProps) {
  const cls = cn(variantClass[variant], className);

  if (to) {
    return (
      <Link to={to} className={cls} onClick={onClick as never}>
        <span className="lux-btn-shine" aria-hidden />
        <span className="relative z-[1]">{children}</span>
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={cls}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        onClick={onClick as never}
      >
        <span className="lux-btn-shine" aria-hidden />
        <span className="relative z-[1]">{children}</span>
      </a>
    );
  }

  return (
    <RippleButton variant={variant} className={className} type={type} disabled={disabled} onClick={onClick}>
      {children}
    </RippleButton>
  );
}
