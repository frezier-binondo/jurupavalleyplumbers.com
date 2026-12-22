import Link from "next/link";

interface LogoProps {
  variant?: "light" | "dark";
}

export function Logo({ variant = "light" }: LogoProps) {
  const isDark = variant === "dark";

  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3 focus:outline-none"
      aria-label="Jurupa Valley Plumbers - Home"
    >
      <span
        className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${
          isDark
            ? "bg-gradient-to-br from-amber-500 to-orange-600 shadow-lg shadow-orange-950/40"
            : "bg-gradient-to-br from-navy-900 to-sky-800 shadow-md shadow-navy-900/20"
        }`}
      >
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-7 w-7"
          aria-hidden="true"
        >
          <path
            d="M20 4.5C20 4.5 9.5 16.2 9.5 23.8C9.5 29.6 14.2 34.5 20 34.5C25.8 34.5 30.5 29.6 30.5 23.8C30.5 16.2 20 4.5 20 4.5Z"
            fill={isDark ? "#FFFFFF" : "#38BDF8"}
            fillOpacity={isDark ? "0.95" : "0.28"}
            stroke="#FFFFFF"
            strokeWidth="2.2"
          />
          <path
            d="M16.5 21.5L23.5 28.5M23.5 19.5C24.9 18.1 25.1 15.9 24.1 14.3L22.2 16.2L19.8 13.8L21.7 11.9C20.1 10.9 17.9 11.1 16.5 12.5C15.1 13.9 14.9 16.1 15.9 17.7L12.6 21C11.9 21.7 11.9 22.8 12.6 23.5L14.5 25.4C15.2 26.1 16.3 26.1 17 25.4L20.3 22.1C21.9 23.1 24.1 22.9 25.5 21.5"
            stroke={isDark ? "#0B1F3A" : "#F59E0B"}
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-tight">
        <span
          className={`font-display text-lg font-extrabold tracking-tight sm:text-xl ${
            isDark ? "text-white" : "text-navy-900"
          }`}
        >
          Jurupa Valley Plumbers
        </span>
        <span
          className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${
            isDark ? "text-amber-300" : "text-sky-700"
          }`}
        >
          24/7 Local Plumbing Dispatch
        </span>
      </span>
    </Link>
  );
}
