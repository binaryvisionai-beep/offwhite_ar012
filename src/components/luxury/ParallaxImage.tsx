import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

type ParallaxImageProps = {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  speed?: number;
  overlay?: boolean;
  children?: React.ReactNode;
};

export function ParallaxImage({
  src,
  alt,
  className,
  imgClassName,
  speed = 0.2,
  overlay = false,
  children,
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [`-${speed * 100}%`, `${speed * 100}%`]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], reduced ? [1, 1, 1] : [1.08, 1, 1.08]);

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.div style={{ y, scale }} className="absolute inset-0 will-change-transform">
        <img src={src} alt={alt} className={cn("h-full w-full object-cover", imgClassName)} loading="lazy" />
      </motion.div>
      {overlay && <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/15 to-black/55 pointer-events-none" />}
      {overlay && (
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(212,184,150,0.12)_0%,transparent_55%)] pointer-events-none" />
      )}
      {children && <div className="relative z-10">{children}</div>}
    </div>
  );
}
