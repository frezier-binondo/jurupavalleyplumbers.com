"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ShieldCheck, Clock, ChevronDown, ArrowRight } from "lucide-react";
import { Logo } from "@/components/Logo";
import { CallNowButton } from "@/components/CallNowButton";

interface SubLink {
  label: string;
  href: string;
  meta?: string;
}

const SERVICE_SUBLINKS: SubLink[] = [
  { label: "Emergency Plumbing", href: "/services/emergency-plumbing", meta: "24/7 Urgent Dispatch" },
  { label: "Drain Cleaning", href: "/services/drain-cleaning", meta: "Sinks, Tubs & Main Lines" },
  { label: "Hydro Jetting", href: "/services/hydro-jetting", meta: "Grease & Root Scouring" },
  { label: "Sewer Line Repair", href: "/services/sewer-line-repair", meta: "Camera & Trenchless" },
  { label: "Water Heater Repair", href: "/services/water-heater-repair", meta: "Tank & Tankless" },
  { label: "Leak Detection", href: "/services/leak-detection", meta: "Non-Invasive Pinpointing" },
  { label: "Slab Leak Repair", href: "/services/slab-leak-repair", meta: "Overhead Reroutes" },
  { label: "Whole House Repiping", href: "/services/whole-house-repiping", meta: "PEX-A & Type L Copper" },
  { label: "Gas Line Repair", href: "/services/gas-line-repair", meta: "Pressure Testing & Permits" },
];

const LOCATION_SUBLINKS: SubLink[] = [
  { label: "Mira Loma, CA", href: "/locations/mira-loma-ca", meta: "ZIP 91752" },
  { label: "Rubidoux, CA", href: "/locations/rubidoux-ca", meta: "ZIP 92509" },
  { label: "Pedley, CA", href: "/locations/pedley-ca", meta: "ZIP 92509" },
  { label: "Glen Avon, CA", href: "/locations/glen-avon-ca", meta: "ZIP 92509" },
  { label: "Jurupa Hills, CA", href: "/locations/jurupa-hills-ca", meta: "ZIP 92509" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"services" | "locations" | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<"services" | "locations" | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  // Close desktop dropdown on route change or outside click / Escape
  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenDropdown(null);
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  const navLinkClass = (href: string) =>
    `inline-flex items-center gap-1 py-2 text-sm font-semibold transition-colors ${
      isActive(href)
        ? "nav-link-active"
        : "text-slate-700 hover:text-orange-600 hover:underline hover:decoration-amber-500 hover:decoration-2 hover:underline-offset-8"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      {/* Top local dispatch ribbon */}
      <div className="bg-navy-900 text-xs text-slate-200">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-medium text-amber-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
              </span>
              24/7 Local Dispatch in Jurupa Valley, CA
            </span>
            <span className="hidden items-center gap-1.5 text-slate-300 sm:inline-flex">
              <ShieldCheck className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
              Licensed &amp; Insured California Plumbing Service
            </span>
          </div>
          <div className="hidden items-center gap-1.5 text-slate-300 md:inline-flex">
            <Clock className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
            Fast Phone-Only Service — No Forms, Instant Help
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Logo variant="light" />

        <nav
          ref={navRef}
          className="hidden items-center gap-6 lg:flex"
          aria-label="Main Navigation"
        >
          <Link href="/" className={navLinkClass("/")}>
            Home
          </Link>

          {/* SERVICES WITH 9-ITEM SUBMENU */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("services")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <div className="flex items-center">
              <Link href="/services" className={navLinkClass("/services")}>
                <span>Services</span>
              </Link>
              <button
                type="button"
                aria-label="Toggle Services submenu"
                aria-expanded={openDropdown === "services"}
                onClick={() =>
                  setOpenDropdown((prev) => (prev === "services" ? null : "services"))
                }
                className="ml-0.5 rounded p-1 text-slate-600 transition-colors hover:text-orange-600"
              >
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    openDropdown === "services" ? "rotate-180 text-orange-600" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {openDropdown === "services" && (
              <div className="absolute left-1/2 top-full z-50 w-[560px] -translate-x-1/2 pt-2">
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-navy-900/15">
                  <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-5 py-3">
                    <span className="font-display text-xs font-extrabold uppercase tracking-wider text-navy-900">
                      9 Core Plumbing Specialties
                    </span>
                    <Link
                      href="/services"
                      onClick={() => setOpenDropdown(null)}
                      className="body-link inline-flex items-center gap-1 text-xs"
                    >
                      <span>All Services Hub</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-1 p-3">
                    {SERVICE_SUBLINKS.map((item) => {
                      const active = pathname === item.href;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpenDropdown(null)}
                          className={`group rounded-xl px-3.5 py-2.5 transition-colors ${
                            active
                              ? "bg-amber-50 text-orange-700"
                              : "hover:bg-sky-50/70"
                          }`}
                        >
                          <div
                            className={`text-sm font-bold ${
                              active
                                ? "text-orange-700 underline decoration-amber-500 decoration-2 underline-offset-4"
                                : "text-navy-900 group-hover:text-orange-600 group-hover:underline group-hover:decoration-amber-500 group-hover:underline-offset-4"
                            }`}
                          >
                            {item.label}
                          </div>
                          {item.meta && (
                            <div className="mt-0.5 text-[11px] text-slate-500">
                              {item.meta}
                            </div>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* LOCATIONS WITH 5-ITEM SUBMENU */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("locations")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <div className="flex items-center">
              <Link href="/locations" className={navLinkClass("/locations")}>
                <span>Locations</span>
              </Link>
              <button
                type="button"
                aria-label="Toggle Locations submenu"
                aria-expanded={openDropdown === "locations"}
                onClick={() =>
                  setOpenDropdown((prev) => (prev === "locations" ? null : "locations"))
                }
                className="ml-0.5 rounded p-1 text-slate-600 transition-colors hover:text-orange-600"
              >
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    openDropdown === "locations" ? "rotate-180 text-orange-600" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {openDropdown === "locations" && (
              <div className="absolute left-1/2 top-full z-50 w-[300px] -translate-x-1/2 pt-2">
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-navy-900/15">
                  <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-4 py-3">
                    <span className="font-display text-xs font-extrabold uppercase tracking-wider text-navy-900">
                      5 Jurupa Valley Markets
                    </span>
                    <Link
                      href="/locations"
                      onClick={() => setOpenDropdown(null)}
                      className="body-link inline-flex items-center gap-1 text-xs"
                    >
                      <span>All Areas</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="space-y-1 p-2.5">
                    {LOCATION_SUBLINKS.map((item) => {
                      const active = pathname === item.href;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpenDropdown(null)}
                          className={`group flex items-center justify-between rounded-xl px-3.5 py-2.5 transition-colors ${
                            active
                              ? "bg-amber-50 text-orange-700"
                              : "hover:bg-sky-50/70"
                          }`}
                        >
                          <span
                            className={`text-sm font-bold ${
                              active
                                ? "text-orange-700 underline decoration-amber-500 decoration-2 underline-offset-4"
                                : "text-navy-900 group-hover:text-orange-600 group-hover:underline group-hover:decoration-amber-500 group-hover:underline-offset-4"
                            }`}
                          >
                            {item.label}
                          </span>
                          {item.meta && (
                            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                              {item.meta}
                            </span>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link href="/blog" className={navLinkClass("/blog")}>
            Blog
          </Link>
          <Link href="/faq" className={navLinkClass("/faq")}>
            FAQ
          </Link>
          <Link href="/contact" className={navLinkClass("/contact")}>
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <CallNowButton variant="compact" pulse />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 p-2.5 text-navy-900 transition-colors hover:bg-slate-100 lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer with Expandable Services & Locations Submenus */}
      {mobileOpen && (
        <div className="max-h-[82vh] overflow-y-auto border-t border-slate-200 bg-white px-4 pb-6 pt-4 shadow-xl lg:hidden">
          <nav className="flex flex-col space-y-1.5" aria-label="Mobile Navigation">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className={`rounded-xl px-4 py-3 text-base font-semibold ${
                isActive("/")
                  ? "bg-amber-50 text-orange-700 underline decoration-amber-500 decoration-2 underline-offset-4"
                  : "text-slate-700 hover:bg-slate-50"
              }`}
            >
              Home
            </Link>

            {/* Mobile Services Submenu */}
            <div className="rounded-xl border border-slate-100 bg-slate-50/50">
              <div className="flex items-center justify-between">
                <Link
                  href="/services"
                  onClick={() => setMobileOpen(false)}
                  className={`flex-1 px-4 py-3 text-base font-semibold ${
                    isActive("/services")
                      ? "text-orange-700 underline decoration-amber-500 decoration-2 underline-offset-4"
                      : "text-slate-700"
                  }`}
                >
                  Services
                </Link>
                <button
                  type="button"
                  aria-label="Expand Services submenu"
                  aria-expanded={mobileExpanded === "services"}
                  onClick={() =>
                    setMobileExpanded((prev) => (prev === "services" ? null : "services"))
                  }
                  className="px-4 py-3 text-slate-600"
                >
                  <ChevronDown
                    className={`h-5 w-5 transition-transform ${
                      mobileExpanded === "services" ? "rotate-180 text-orange-600" : ""
                    }`}
                  />
                </button>
              </div>
              {mobileExpanded === "services" && (
                <div className="space-y-1 border-t border-slate-200/70 px-3 py-2">
                  {SERVICE_SUBLINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block rounded-lg px-3 py-2 text-sm font-semibold ${
                        pathname === item.href
                          ? "bg-amber-100/70 text-orange-700 underline decoration-amber-500 underline-offset-4"
                          : "text-slate-700 hover:bg-white hover:text-orange-600"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Locations Submenu */}
            <div className="rounded-xl border border-slate-100 bg-slate-50/50">
              <div className="flex items-center justify-between">
                <Link
                  href="/locations"
                  onClick={() => setMobileOpen(false)}
                  className={`flex-1 px-4 py-3 text-base font-semibold ${
                    isActive("/locations")
                      ? "text-orange-700 underline decoration-amber-500 decoration-2 underline-offset-4"
                      : "text-slate-700"
                  }`}
                >
                  Locations
                </Link>
                <button
                  type="button"
                  aria-label="Expand Locations submenu"
                  aria-expanded={mobileExpanded === "locations"}
                  onClick={() =>
                    setMobileExpanded((prev) => (prev === "locations" ? null : "locations"))
                  }
                  className="px-4 py-3 text-slate-600"
                >
                  <ChevronDown
                    className={`h-5 w-5 transition-transform ${
                      mobileExpanded === "locations" ? "rotate-180 text-orange-600" : ""
                    }`}
                  />
                </button>
              </div>
              {mobileExpanded === "locations" && (
                <div className="space-y-1 border-t border-slate-200/70 px-3 py-2">
                  {LOCATION_SUBLINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm font-semibold ${
                        pathname === item.href
                          ? "bg-amber-100/70 text-orange-700 underline decoration-amber-500 underline-offset-4"
                          : "text-slate-700 hover:bg-white hover:text-orange-600"
                      }`}
                    >
                      <span>{item.label}</span>
                      {item.meta && (
                        <span className="text-xs text-slate-500">{item.meta}</span>
                      )}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/blog"
              onClick={() => setMobileOpen(false)}
              className={`rounded-xl px-4 py-3 text-base font-semibold ${
                isActive("/blog")
                  ? "bg-amber-50 text-orange-700 underline decoration-amber-500 decoration-2 underline-offset-4"
                  : "text-slate-700 hover:bg-slate-50"
              }`}
            >
              Blog
            </Link>
            <Link
              href="/faq"
              onClick={() => setMobileOpen(false)}
              className={`rounded-xl px-4 py-3 text-base font-semibold ${
                isActive("/faq")
                  ? "bg-amber-50 text-orange-700 underline decoration-amber-500 decoration-2 underline-offset-4"
                  : "text-slate-700 hover:bg-slate-50"
              }`}
            >
              FAQ
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className={`rounded-xl px-4 py-3 text-base font-semibold ${
                isActive("/contact")
                  ? "bg-amber-50 text-orange-700 underline decoration-amber-500 decoration-2 underline-offset-4"
                  : "text-slate-700 hover:bg-slate-50"
              }`}
            >
              Contact
            </Link>
          </nav>
          <div className="mt-4 border-t border-slate-100 pt-4">
            <CallNowButton variant="emergency" className="w-full" />
          </div>
        </div>
      )}
    </header>
  );
}
