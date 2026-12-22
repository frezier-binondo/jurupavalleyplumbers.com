import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  MapPin,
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
import { SERVICES, getServiceBySlug } from "@/data/services";
import { LOCATIONS } from "@/data/locations";
import { SITE_CONFIG } from "@/lib/site";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: { absolute: service.seoTitle },
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedServices = SERVICES.filter((s) =>
    service.relatedServiceSlugs.includes(s.slug)
  );

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.h1,
    serviceType: service.name,
    description: service.metaDescription,
    provider: {
      "@type": "Plumber",
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.domain,
    },
    areaServed: {
      "@type": "City",
      name: "Jurupa Valley, CA",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_CONFIG.domain}/` },
      { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_CONFIG.domain}/services` },
      {
        "@type": "ListItem",
        position: 3,
        name: service.name,
        item: `${SITE_CONFIG.domain}/services/${service.slug}`,
      },
    ],
  };

  return (
    <div className="bg-white">
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* FULL-WIDTH BANNER WITH VISIBLE BACKGROUND IMAGE */}
      <PageBanner
        backgroundImage={service.image}
        backgroundAlt={service.imageAlt}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.name },
        ]}
        badge={
          <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-950/65 border border-amber-300/35 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-300 backdrop-blur-xs">
            <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
            {service.heroBadge} • Jurupa Valley, CA
          </span>
        }
        title={service.h1}
        description={`${service.shortTagline} Phone-only local dispatch covering Mira Loma, Rubidoux, Pedley, Glen Avon, and Jurupa Hills.`}
        actions={
          <>
            <CallNowButton variant="emergency" pulse />
            <Link
              href="/contact"
              className="body-link-dark inline-flex items-center gap-1.5 text-sm"
            >
              <span>View Dispatch Area &amp; Map</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </>
        }
      />

      {/* MAIN CONTENT + SIDEBAR */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Primary Column */}
          <div className="lg:col-span-8">
            {/* Common Warning Signs */}
            <Reveal className="rounded-2xl border border-amber-200 bg-amber-50/50 p-6 sm:p-7">
              <div className="flex items-center gap-2.5 text-navy-900">
                <AlertCircle className="h-5 w-5 text-orange-600 shrink-0" aria-hidden="true" />
                <h2 className="font-display text-xl font-extrabold sm:text-2xl">
                  Common Warning Signs of {service.name} Problems
                </h2>
              </div>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {service.symptoms.map((sym) => (
                  <li key={sym} className="flex items-start gap-2.5 text-sm leading-6 text-slate-700">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-orange-600" aria-hidden="true" />
                    <span>{sym}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Detailed Localized Sections */}
            <div className="mt-10 space-y-10">
              {service.sections.map((section, idx) => (
                <Reveal key={section.heading}>
                  <h2 className="font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
                    {section.heading}
                  </h2>
                  <RichText paragraphs={section.paragraphs} className="mt-4" />
                  {idx === 1 && (
                    <div className="mt-7 overflow-hidden rounded-2xl border border-slate-200 shadow-md">
                      <Image
                        src={service.secondaryImage}
                        alt={service.secondaryImageAlt}
                        width={960}
                        height={600}
                        className="h-[250px] w-full object-cover sm:h-[310px]"
                      />
                    </div>
                  )}
                </Reveal>
              ))}
            </div>

            {/* Pricing Factors (transparent, no unsupported quotes) */}
            <Reveal className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-navy-900">
                <Scale className="h-5 w-5 text-sky-700 shrink-0" aria-hidden="true" />
                <h2 className="font-display text-2xl font-extrabold">
                  What Influences {service.name} Scope &amp; Pricing Factors
                </h2>
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">
                Every Jurupa Valley home has different pipe materials, depth, and accessibility. Rather than quoting misleading ballpark prices sight unseen, technicians diagnose your exact line first and walk through these key cost drivers before work begins:
              </p>
              <ul className="mt-4 space-y-2.5 text-sm leading-6 text-slate-700 sm:text-base">
                {service.pricingFactors.map((factor) => (
                  <li key={factor} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-sky-700" aria-hidden="true" />
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Caller Prep Box */}
            <CallerPrepBox
              serviceContext={service.name}
              whenToCall={service.whenToCall}
              whatToHaveReady={service.whatToHaveReady}
            />

            {/* Service FAQs */}
            <Reveal className="mt-12">
              <h2 className="font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
                {service.name} FAQs for Jurupa Valley Homeowners
              </h2>
              <div className="mt-5">
                <FaqAccordion items={service.faqs} />
              </div>
            </Reveal>
          </div>

          {/* Sticky Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-6">
              <div className="rounded-3xl bg-navy-900 p-6 text-white shadow-xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
                  Direct Phone Dispatch
                </span>
                <h3 className="mt-3 font-display text-2xl font-extrabold">
                  Need {service.name} Today?
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  No forms to fill out. Speak directly with local Jurupa Valley dispatch for fast triage and arrival timing.
                </p>
                <div className="mt-5">
                  <CallNowButton variant="emergency" pulse className="w-full" />
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <h3 className="font-display text-lg font-extrabold text-navy-900">
                  Related Plumbing Services
                </h3>
                <ul className="mt-4 space-y-3">
                  {relatedServices.map((rel) => (
                    <li key={rel.slug}>
                      <Link
                        href={`/services/${rel.slug}`}
                        className="body-link flex items-center justify-between text-sm"
                      >
                        <span>{rel.name}</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                  <li className="pt-2 border-t border-slate-200">
                    <Link href="/services" className="body-link text-sm">
                      View All 9 Plumbing Services →
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex items-center gap-2 text-navy-900">
                  <MapPin className="h-4 w-4 text-orange-600" aria-hidden="true" />
                  <h3 className="font-display text-lg font-extrabold">
                    Jurupa Valley Areas Served
                  </h3>
                </div>
                <ul className="mt-3 space-y-2.5">
                  {LOCATIONS.map((loc) => (
                    <li key={loc.slug}>
                      <Link
                        href={`/locations/${loc.slug}/${service.slug}`}
                        className="body-link text-sm"
                      >
                        {service.name} in {loc.cityState} ({loc.zipCode})
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
