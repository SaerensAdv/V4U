import { Link } from "wouter";
import logoWordmark from "@assets/V4U_logo_-_rechthoek_1778692962648.png";
import logoBadge from "@assets/V4U_logo_-_rond_1778692962649.png";

interface LogoProps {
  variant?: "wordmark" | "badge";
  className?: string;
  height?: number;
  linkTo?: string | null;
  invert?: boolean;
}

export function V4ULogo({
  variant = "wordmark",
  className,
  height = 32,
  linkTo = "/",
  invert = false,
}: LogoProps) {
  const src = variant === "badge" ? logoBadge : logoWordmark;
  const img = (
    <img
      src={src}
      alt="V4U"
      style={{
        height,
        width: "auto",
        display: "block",
        filter: invert ? "invert(1) brightness(2)" : undefined,
      }}
      className={className}
    />
  );
  if (linkTo === null) return img;
  return (
    <Link href={linkTo} className="inline-block hover:opacity-80 transition-opacity" aria-label="V4U — terug naar start">
      {img}
    </Link>
  );
}
