import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageBannerProps {
  backgroundImage: string;
  backgroundAlt: string;
  objectPosition?: string;
  breadcrumbs?: BreadcrumbItem[];
  badge?: ReactNode;
  title: ReactNode;
  description: string;
  actions?: ReactNode;
  footerStrip?: ReactNode;
  tall?: boolean;
}

export function PageBanner({
  backgroundImage,
  backgroundAlt,
  objectPosition = "object-center",
  breadcrumbs,
  badge,
  title,
  description,
  actions,
  footerStrip,
  tall = false,
}: PageBannerProps) {
  return (
    <section
      className={`relative overflow-hidden bg-navy-950 text-white ${
        tall ? "py-16 sm:py-24 lg:py-28" : "py-14 sm:py-20 lg:py-24"
      }`}
    >
      {/* Full-bleed clearly visible banner background image */}
      <Image
        src={backgroundImage}
        alt={backgroundAlt}
        fill
        priority
        sizes="100vw"
        className={`object-cover ${objectPosition}`}
      />

      {/* Balanced translucent scrim: keeps background visibly clear while ensuring crisp white typography */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy-950/78 via-navy-950/58 to-navy-900/42"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/65 via-transparent to-navy-950/35"
        aria-hidden="true"
      />

      {/* Full-width text container (no side image box) */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="w-full">
          {breadcrumbs && breadcrumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="mb-4 text-xs font-medium text-slate-200 drop-shadow-xs">
              {breadcrumbs.map((crumb, idx) => (
                <span key={crumb.label}>
                  {idx > 0 && <span className="mx-2 text-slate-300">/</span>}
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="underline underline-offset-4 hover:text-amber-300"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="font-semibold text-amber-300">{crumb.label}</span>
                  )}
                </span>
              ))}
            </nav>
          )}

          {badge && <div className="mb-4">{badge}</div>}

          <h1 className="w-full font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-white drop-shadow-md sm:text-5xl lg:text-[54px]">
            {title}
          </h1>

          <p className="mt-5 w-full text-base leading-7 text-slate-100 drop-shadow-sm sm:text-lg sm:leading-8 lg:text-xl">
            {description}
          </p>

          {actions && <div className="mt-7 flex flex-wrap items-center gap-4">{actions}</div>}

          {footerStrip && (
            <div className="mt-8 border-t border-white/25 pt-6">{footerStrip}</div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
