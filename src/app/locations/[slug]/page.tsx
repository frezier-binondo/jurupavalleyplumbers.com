import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Droplets,
  MapPin,
  Route,
  Wrench,
} from "lucide-react";
import { CallNowButton } from "@/components/CallNowButton";
import { PageBanner } from "@/components/PageBanner";
import { RichText } from "@/components/RichText";
import { Reveal } from "@/components/Reveal";
import { CallerPrepBox } from "@/components/CallerPrepBox";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { LOCATIONS, getLocationBySlug } from "@/data/locations";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/lib/site";

export function generateStaticParams() {
  return LOCATIONS.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);
  if (!loc) return {};

  return {
    title: { absolute: loc.seoTitle },
    description: loc.metaDescription,
    alternates: { canonical: `/locations/${loc.slug}` },
  };
}

export default async function LocationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);
  if (!loc) notFound();

  const nearbyLocations = LOCATIONS.filter((l) => loc.nearbySlugs.includes(l.slug));

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_CONFIG.domain}/` },
      { "@type": "ListItem", position: 2, name: "Locations", item: `${SITE_CONFIG.domain}/locations` },
      {
        "@type": "ListItem",
        position: 3,
        name: loc.cityState,
        item: `${SITE_CONFIG.domain}/locations/${loc.slug}`,
      },
    ],
  };

  return (
    <div className="bg-white">
      <JsonLd data={breadcrumbSchema} />

      {/* FULL-WIDTH BANNER WITH VISIBLE BACKGROUND IMAGE */}
      <PageBanner
        backgroundImage={loc.image}
        backgroundAlt={loc.imageAlt}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Locations", href: "/locations" },
          { label: loc.cityState },
        ]}
        badge={
          <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-950/65 border border-amber-300/35 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-300 backdrop-blur-xs">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            Jurupa Valley District • ZIP {loc.zipCode}
          </span>
        }
        title={loc.h1}
        description={`${loc.shortSummary} Direct phone-only 24/7 dispatch with zero web forms across ${loc.cityState}.`}
        actions={
          <>
            <CallNowButton variant="emergency" pulse />
            <Link
              href="/services"
              className="body-link-dark inline-flex items-center gap-1.5 text-sm"
            >
              <span>Explore 9 Core Plumbing Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </>
        }
      />

      {/* LOCAL PROFILE STRIP */}
      <section className="border-b border-slate-200 bg-slate-50 py-6">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          <div className="flex items-start gap-3 rounded-xl bg-white p-4 border border-slate-200">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Primary ZIP Code</p>
              <p className="font-display font-bold text-navy-900">{loc.zipCode} ({loc.name})</p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-xl bg-white p-4 border border-slate-200">
            <Route className="mt-0.5 h-5 w-5 shrink-0 text-sky-700" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Major Corridors</p>
              <p className="text-sm font-semibold text-navy-900">{loc.corridors}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-xl bg-white p-4 border border-slate-200">
            <Droplets className="mt-0.5 h-5 w-5 shrink-0 text-sky-600" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Local Water Utility</p>
              <p className="text-sm font-semibold text-navy-900">{loc.waterProvider}</p>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT + SIDEBAR */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {/* Local Highlights */}
            <Reveal className="rounded-2xl border border-sky-200 bg-sky-50/60 p-6 sm:p-7">
              <h2 className="font-display text-xl font-extrabold text-navy-900 sm:text-2xl">
                Key Local Plumbing Conditions in {loc.cityState}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-6 text-slate-700 sm:text-base">
                {loc.localHighlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-sky-700" aria-hidden="true" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Detailed Localized Sections */}
            <div className="mt-10 space-y-10">
              {loc.sections.map((section, idx) => (
                <Reveal key={section.heading}>
                  <h2 className="font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
                    {section.heading}
                  </h2>
                  <RichText paragraphs={section.paragraphs} className="mt-4" />
                  {idx === 0 && (
                    <div className="mt-7 overflow-hidden rounded-2xl border border-slate-200 shadow-md">
                      <Image
                        src={loc.secondaryImage}
                        alt={loc.secondaryImageAlt}
                        width={960}
                        height={600}
                        className="h-[250px] w-full object-cover sm:h-[310px]"
                      />
                    </div>
                  )}
                </Reveal>
              ))}
            </div>

            {/* Unique Localized Service Pages in This Market */}
            <Reveal className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
              <div className="flex items-center gap-2 text-navy-900">
                <Wrench className="h-5 w-5 text-orange-600" aria-hidden="true" />
                <h2 className="font-display text-2xl font-extrabold">
                  All 9 Core Plumbing Services in {loc.cityState}
                </h2>
              </div>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                Select any dedicated {loc.name} ({loc.zipCode}) service page below for neighborhood-specific diagnostics, warning signs, and phone-only dispatch readiness:
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {SERVICES.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={`/locations/${loc.slug}/${svc.slug}`}
                    className="body-link flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm transition hover:border-amber-300 hover:shadow-xs"
                  >
                    <span>
                      {svc.name} in {loc.name}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </Reveal>

            {/* Caller Prep Box */}
            <CallerPrepBox
              serviceContext={`${loc.name} Plumbing Calls`}
              whenToCall={loc.whenToCall}
              whatToHaveReady={loc.whatToHaveReady}
            />

            {/* Local FAQs */}
            <Reveal className="mt-12">
              <h2 className="font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
                {loc.cityState} Plumbing FAQs
              </h2>
              <div className="mt-5">
                <FaqAccordion items={loc.faqs} />
              </div>
            </Reveal>
          </div>

          {/* Sticky Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-6">
              <div className="rounded-3xl bg-navy-900 p-6 text-white shadow-xl">
                <span className="inline-flex rounded-full bg-amber-500/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
                  24/7 Local Dispatch
                </span>
                <h3 className="mt-3 font-display text-2xl font-extrabold">
                  Need a Plumber in {loc.name}?
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Tap Call Now for direct phone dispatch serving {loc.cityState} and surrounding Jurupa Valley neighborhoods.
                </p>
                <div className="mt-5">
                  <CallNowButton variant="emergency" pulse className="w-full" />
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <h3 className="font-display text-lg font-extrabold text-navy-900">
                  Nearby Jurupa Valley Markets
                </h3>
                <ul className="mt-4 space-y-3">
                  {nearbyLocations.map((near) => (
                    <li key={near.slug}>
                      <Link
                        href={`/locations/${near.slug}`}
                        className="body-link flex items-center justify-between text-sm"
                      >
                        <span>
                          {near.cityState} ({near.zipCode})
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                  <li className="border-t border-slate-200 pt-2">
                    <Link href="/locations" className="body-link text-sm">
                      View All Jurupa Valley Areas →
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-display text-lg font-extrabold text-navy-900">
                  Helpful Homeowner Resources
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm">
                  <li>
                    <Link href="/blog" className="body-link">
                      Jurupa Valley Plumbing Blog
                    </Link>
                  </li>
                  <li>
                    <Link href="/faq" className="body-link">
                      10 Common Plumbing FAQs
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact" className="body-link">
                      Service Area Map &amp; Dispatch Info
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
