import Link from "next/link";
import { MapPin, Clock, ShieldCheck, ExternalLink } from "lucide-react";
import { Logo } from "@/components/Logo";
import { CallNowButton } from "@/components/CallNowButton";
import { SITE_CONFIG } from "@/lib/site";

const SERVICE_LINKS = [
  { name: "Emergency Plumbing", href: "/services/emergency-plumbing" },
  { name: "Drain Cleaning", href: "/services/drain-cleaning" },
  { name: "Hydro Jetting", href: "/services/hydro-jetting" },
  { name: "Sewer Line Repair", href: "/services/sewer-line-repair" },
  { name: "Water Heater Repair", href: "/services/water-heater-repair" },
  { name: "Leak Detection", href: "/services/leak-detection" },
  { name: "Slab Leak Repair", href: "/services/slab-leak-repair" },
  { name: "Whole House Repiping", href: "/services/whole-house-repiping" },
  { name: "Gas Line Repair", href: "/services/gas-line-repair" },
];

const LOCATION_LINKS = [
  { name: "Mira Loma, CA", href: "/locations/mira-loma-ca" },
  { name: "Rubidoux, CA", href: "/locations/rubidoux-ca" },
  { name: "Pedley, CA", href: "/locations/pedley-ca" },
  { name: "Glen Avon, CA", href: "/locations/glen-avon-ca" },
  { name: "Jurupa Hills, CA", href: "/locations/jurupa-hills-ca" },
];

export function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300 pb-20 md:pb-0">
      {/* Visible Service Area Map Band */}
      <div className="border-b border-white/10 bg-navy-900/70">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Local Service Area Map
              </span>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
                Serving Every Neighborhood Across Jurupa Valley, CA
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-base">
                Our local dispatch serves residential homes, ranches, and commercial facilities across ZIP codes 92509 and 91752—including Mira Loma, Rubidoux, Pedley, Glen Avon, and Jurupa Hills.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <CallNowButton variant="primary" />
                <a
                  href={SITE_CONFIG.mapShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="body-link-dark inline-flex items-center gap-1.5 text-sm"
                >
                  <span>Open Jurupa Valley Map</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border-2 border-white/15 bg-navy-900 shadow-2xl">
                <iframe
                  title="Jurupa Valley Plumbers Service Area Map"
                  src={SITE_CONFIG.mapEmbedUrl}
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block h-[270px] w-full sm:h-[310px]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo variant="dark" />
            <p className="mt-4 text-sm leading-6 text-slate-300">
              Dedicated, phone-only residential and commercial plumbing dispatch for Jurupa Valley, CA. Speak directly with local plumbing specialists for urgent leaks, clogged drains, slab leaks, sewer repairs, and water heaters—without waiting on web forms.
            </p>
            <div className="mt-5 space-y-2.5 text-sm text-slate-300">
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-amber-400 shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.hours}</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-sky-400 shrink-0" aria-hidden="true" />
                <span>Jurupa Valley, CA (92509 &amp; 91752)</span>
              </p>
              <p className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>Upfront Diagnostics &amp; Code-Compliant Repairs</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-amber-300">
              Plumbing Services
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {SERVICE_LINKS.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="text-sm text-slate-300 underline decoration-slate-600 underline-offset-4 transition-colors hover:text-amber-300 hover:decoration-amber-400"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-amber-300">
              Service Areas
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link
                  href="/locations"
                  className="text-sm font-semibold text-white underline decoration-amber-400 underline-offset-4 hover:text-amber-300"
                >
                  All Jurupa Valley Areas
                </Link>
              </li>
              {LOCATION_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-slate-300 underline decoration-slate-600 underline-offset-4 transition-colors hover:text-amber-300 hover:decoration-amber-400"
                  >
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-amber-300">
              Resources
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link href="/" className="text-sm text-slate-300 underline decoration-slate-600 underline-offset-4 hover:text-amber-300">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-sm text-slate-300 underline decoration-slate-600 underline-offset-4 hover:text-amber-300">
                  Services Hub
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-sm text-slate-300 underline decoration-slate-600 underline-offset-4 hover:text-amber-300">
                  Plumbing Blog
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-sm text-slate-300 underline decoration-slate-600 underline-offset-4 hover:text-amber-300">
                  Plumbing FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-slate-300 underline decoration-slate-600 underline-offset-4 hover:text-amber-300">
                  Contact &amp; Map
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights reserved. Local Plumbing Dispatch for Jurupa Valley, CA.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/sitemap.xml" className="hover:text-amber-300 underline underline-offset-4">
              Sitemap
            </Link>
            <a
              href={SITE_CONFIG.mapShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-300 underline underline-offset-4"
            >
              Google Map
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
