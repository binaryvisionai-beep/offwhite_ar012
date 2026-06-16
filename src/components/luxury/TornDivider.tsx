type TornDividerProps = {
  color?: string;
  flip?: boolean;
  className?: string;
};

export function TornDivider({ color = "var(--cream-warm)", flip = false, className = "" }: TornDividerProps) {
  return (
    <div
      className={`relative w-full h-6 pointer-events-none ${flip ? "rotate-180" : ""} ${className}`}
      style={{
        background: color,
        clipPath:
          "polygon(0% 100%, 2% 55%, 4% 100%, 6% 45%, 8% 100%, 10% 60%, 12% 100%, 14% 50%, 16% 100%, 18% 65%, 20% 100%, 22% 48%, 24% 100%, 26% 72%, 28% 100%, 30% 42%, 32% 100%, 34% 58%, 36% 100%, 38% 52%, 40% 100%, 42% 38%, 44% 100%, 46% 68%, 48% 100%, 50% 45%, 52% 100%, 54% 75%, 56% 100%, 58% 48%, 60% 100%, 62% 62%, 64% 100%, 66% 54%, 68% 100%, 70% 40%, 72% 100%, 74% 70%, 76% 100%, 78% 50%, 80% 100%, 82% 78%, 84% 100%, 86% 44%, 88% 100%, 90% 58%, 92% 100%, 94% 52%, 96% 100%, 98% 38%, 100% 100%)",
      }}
      aria-hidden
    />
  );
}
