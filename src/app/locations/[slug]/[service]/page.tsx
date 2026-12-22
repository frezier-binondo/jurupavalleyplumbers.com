import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Droplets,
  MapPin,
  Route,
  Scale,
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
import { SERVICES, getServiceBySlug } from "@/data/services";
import {
  ALL_LOCATION_SERVICES,
  getLocationService,
} from "@/data/location-services";
import { SITE_CONFIG } from "@/lib/site";

export function generateStaticParams() {
  return ALL_LOCATION_SERVICES.map((item) => ({
    slug: item.locationSlug,
    service: item.serviceSlug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; service: string }>;
}): Promise<Metadata> {
  const { slug, service } = await params;
  const page = getLocationService(slug, service);
  if (!page) return {};

  return {
    title: { absolute: page.seoTitle },
    description: page.metaDescription,
    alternates: {
      canonical: `/locations/${page.locationSlug}/${page.serviceSlug}`,
    },
  };
}

export default async function LocationServicePage({
  params,
}: {
  params: Promise<{ slug: string; service: string }>;
}) {
  const { slug, service } = await params;
  const page = getLocationService(slug, service);
  const location = getLocationBySlug(slug);
  const coreService = getServiceBySlug(service);

  if (!page || !location || !coreService) notFound();

  const siblingServices = SERVICES.filter((s) => s.slug !== coreService.slug);
  const nearbyLocations = LOCATIONS.filter((l) =>
    location.nearbySlugs.includes(l.slug)
  );

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.h1,
    serviceType: coreService.name,
    description: page.metaDescription,
    provider: {
      "@type": "Plumber",
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.domain,
    },
    areaServed: {
      "@type": "Place",
      name: `${location.cityState} ${location.zipCode}`,
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_CONFIG.domain}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Locations",
        item: `${SITE_CONFIG.domain}/locations`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: location.cityState,
        item: `${SITE_CONFIG.domain}/locations/${location.slug}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: coreService.name,
        item: `${SITE_CONFIG.domain}/locations/${location.slug}/${coreService.slug}`,
      },
    ],
  };

  return (
    <div className="bg-white">
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* FULL-WIDTH BANNER WITH VISIBLE BACKGROUND IMAGE */}
      <PageBanner
        backgroundImage={page.bannerImage}
        backgroundAlt={page.bannerAlt}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Locations", href: "/locations" },
          { label: location.cityState, href: `/locations/${location.slug}` },
          { label: coreService.name },
        ]}
        badge={
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/35 bg-navy-950/65 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-300 backdrop-blur-xs">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {page.localScenarioBadge} • ZIP {location.zipCode}
          </span>
        }
        title={page.h1}
        description={page.heroSummary}
        actions={
          <>
            <CallNowButton variant="emergency" pulse />
            <Link
              href={`/locations/${location.slug}`}
              className="body-link-dark inline-flex items-center gap-1.5 text-sm"
            >
              <span>All {location.name} Plumbing Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </>
        }
      />

      {/* LOCAL MARKET PROFILE STRIP */}
      <section className="border-b border-slate-200 bg-slate-50 py-5">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Service Market
              </p>
              <p className="font-display font-bold text-navy-900">
                {location.cityState} ({location.zipCode})
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
            <Route className="mt-0.5 h-5 w-5 shrink-0 text-sky-700" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Local Corridors
              </p>
              <p className="text-sm font-semibold text-navy-900">
                {location.corridors}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
            <Droplets className="mt-0.5 h-5 w-5 shrink-0 text-sky-600" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Water Utility Area
              </p>
              <p className="text-sm font-semibold text-navy-900">
                {location.waterProvider}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT + STICKY SIDEBAR */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {/* Local Symptoms Box */}
            <Reveal className="rounded-2xl border border-amber-200 bg-amber-50/50 p-6 sm:p-7">
              <div className="flex items-center gap-2.5 text-navy-900">
                <AlertCircle className="h-5 w-5 shrink-0 text-orange-600" aria-hidden="true" />
                <h2 className="font-display text-xl font-extrabold sm:text-2xl">
                  {page.localScenarioTitle}
                </h2>
              </div>
              <p className="mt-2 text-sm text-slate-600">
                Warning signs {location.name} homeowners and property managers call us about most often:
              </p>
              <ul className="mt-4 space-y-2.5 text-sm leading-6 text-slate-700 sm:text-base">
                {page.localSymptoms.map((sym) => (
                  <li key={sym} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-orange-600"
                      aria-hidden="true"
                    />
                    <span>{sym}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Detailed Hyper-Local Sections */}
            <div className="mt-10 space-y-10">
              {page.sections.map((section, idx) => (
                <Reveal key={section.heading}>
                  <h2 className="font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
                    {section.heading}
                  </h2>
                  <RichText paragraphs={section.paragraphs} className="mt-4" />
                  {idx === 0 && (
                    <div className="mt-7 overflow-hidden rounded-2xl border border-slate-200 shadow-md">
                      <Image
                        src={page.bodyImage}
                        alt={page.bodyImageAlt}
                        width={960}
                        height={600}
                        className="h-[260px] w-full object-cover sm:h-[330px]"
                      />
                    </div>
                  )}
                </Reveal>
              ))}
            </div>

            {/* Local Scope & Pricing Factors */}
            <Reveal className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-navy-900">
                <Scale className="h-5 w-5 shrink-0 text-sky-700" aria-hidden="true" />
                <h2 className="font-display text-2xl font-extrabold">
                  What Determines {coreService.name} Scope in {location.name}
                </h2>
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">
                Because properties across {location.cityState} ({location.zipCode}) vary in pipe age, foundation type, and access, our technician diagnoses your exact line first and walks through these transparent cost drivers before starting work:
              </p>
              <ul className="mt-4 space-y-2.5 text-sm leading-6 text-slate-700 sm:text-base">
                {page.scopeFactors.map((factor) => (
                  <li key={factor} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-sky-700"
                      aria-hidden="true"
                    />
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Phone-Only Triage & Caller Prep Box */}
            <CallerPrepBox
              serviceContext={`${coreService.name} in ${location.name}`}
              whenToCall={page.whenToCall}
              whatToHaveReady={page.whatToHaveReady}
            />

            {/* Unique Local FAQs */}
            <Reveal className="mt-12">
              <h2 className="font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
                {coreService.name} FAQs in {location.cityState}
              </h2>
              <div className="mt-5">
                <FaqAccordion items={page.faqs} />
              </div>
            </Reveal>
          </div>

          {/* Sticky Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-6">
              <div className="rounded-3xl bg-navy-900 p-6 text-white shadow-xl">
                <span className="inline-flex rounded-full bg-amber-500/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
                  24/7 {location.name} Dispatch
                </span>
                <h3 className="mt-3 font-display text-2xl font-extrabold">
                  Need {coreService.name} in {location.name}?
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  No web forms or waiting. Tap Call Now to connect straight to local dispatch serving {location.cityState} ({location.zipCode}).
                </p>
                <div className="mt-5">
                  <CallNowButton variant="emergency" pulse className="w-full" />
                </div>
              </div>

              {/* Other Services in THIS Location */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <div className="flex items-center gap-2 text-navy-900">
                  <Wrench className="h-4 w-4 text-orange-600" aria-hidden="true" />
                  <h3 className="font-display text-lg font-extrabold">
                    More {location.name} Services
                  </h3>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {siblingServices.map((svc) => (
                    <li key={svc.slug}>
                      <Link
                        href={`/locations/${location.slug}/${svc.slug}`}
                        className="body-link flex items-center justify-between text-sm"
                      >
                        <span>
                          {svc.name} in {location.name}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                  <li className="border-t border-slate-200 pt-2">
                    <Link
                      href={`/locations/${location.slug}`}
                      className="body-link text-sm"
                    >
                      Back to {location.cityState} Overview →
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Same Service in Nearby Jurupa Valley Markets */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex items-center gap-2 text-navy-900">
                  <MapPin className="h-4 w-4 text-sky-700" aria-hidden="true" />
                  <h3 className="font-display text-lg font-extrabold">
                    {coreService.name} Nearby
                  </h3>
                </div>
                <ul className="mt-3 space-y-2.5">
                  {nearbyLocations.map((near) => (
                    <li key={near.slug}>
                      <Link
                        href={`/locations/${near.slug}/${coreService.slug}`}
                        className="body-link text-sm"
                      >
                        {coreService.name} in {near.cityState}
                      </Link>
                    </li>
                  ))}
                  <li className="border-t border-slate-200 pt-2">
                    <Link
                      href={`/services/${coreService.slug}`}
                      className="body-link text-sm"
                    >
                      Jurupa Valley {coreService.name} Hub →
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
