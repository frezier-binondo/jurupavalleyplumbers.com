import { PhoneCall } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";

interface CallNowButtonProps {
  variant?: "primary" | "emergency" | "dark" | "outline" | "compact";
  label?: string;
  className?: string;
  pulse?: boolean;
}

export function CallNowButton({
  variant = "primary",
  label = SITE_CONFIG.ctaLabel,
  className = "",
  pulse = false,
}: CallNowButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2.5 rounded-xl font-display font-bold tracking-tight transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 active:scale-[0.98]";

  const styles: Record<NonNullable<CallNowButtonProps["variant"]>, string> = {
    primary:
      "bg-gradient-to-r from-orange-600 to-amber-500 px-6 py-3.5 text-base text-white shadow-lg shadow-orange-600/25 hover:from-orange-500 hover:to-amber-400 hover:-translate-y-0.5",
    emergency:
      "bg-gradient-to-r from-red-600 via-orange-600 to-amber-500 px-7 py-4 text-base sm:text-lg text-white shadow-xl shadow-red-900/25 hover:brightness-110 hover:-translate-y-0.5",
    dark: "bg-navy-900 px-6 py-3.5 text-base text-white shadow-lg shadow-navy-900/25 hover:bg-navy-800 hover:-translate-y-0.5",
    outline:
      "border-2 border-white/80 bg-white/10 px-6 py-3.5 text-base text-white backdrop-blur-sm hover:bg-white hover:text-navy-900",
    compact:
      "bg-gradient-to-r from-orange-600 to-amber-500 px-4 py-2.5 text-sm text-white shadow-md shadow-orange-600/20 hover:from-orange-500 hover:to-amber-400",
  };

  return (
    <a
      href={SITE_CONFIG.phoneHref}
      aria-label="Call Jurupa Valley Plumbers Now"
      className={`${base} ${styles[variant]} ${pulse ? "cta-pulse" : ""} ${className}`}
    >
      <PhoneCall className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
