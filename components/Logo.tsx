import Link from "next/link";
import { siteConfig } from "@/data/site";

interface LogoProps {
  inverted?: boolean;
  size?: "sm" | "md" | "lg";
}

export function Logo({ inverted = false, size = "md" }: LogoProps) {
  const textSize =
    size === "sm"
      ? "text-lg"
      : size === "lg"
        ? "text-2xl"
        : "text-xl";

  return (
    <Link
      href="/"
      className="inline-flex items-baseline gap-0.5 font-semibold tracking-tight focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 rounded-sm"
      aria-label={`${siteConfig.brandName} home`}
    >
      <span
        className={`${textSize} font-bold tracking-[-0.03em] ${
          inverted ? "text-white" : "text-navy-900"
        }`}
      >
        {siteConfig.brandName}
      </span>
      <span
        className={`inline-block h-1.5 w-1.5 rounded-full ${
          inverted ? "bg-teal-400" : "bg-teal-600"
        }`}
        aria-hidden="true"
      />
    </Link>
  );
}
