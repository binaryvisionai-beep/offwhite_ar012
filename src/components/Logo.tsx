import { Link } from "@tanstack/react-router";
import logoImg from "@/assets/OffWhite_Logo2.png";

type LogoProps = {
  light?: boolean;
  className?: string;
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: "h-14",
  md: "h-20",
  lg: "h-28",
};

export function Logo({ light = false, className = "", size = "md" }: LogoProps) {
  return (
    <Link to="/" aria-label="The Off White — Home" className={`inline-block ${className}`}>
      <img
        src={logoImg}
        alt="The Off White Bar & Grill"
        className={`${sizes[size]} w-auto object-contain transition-opacity duration-500 ${light ? "brightness-0 invert" : ""}`}
      />
    </Link>
  );
}
