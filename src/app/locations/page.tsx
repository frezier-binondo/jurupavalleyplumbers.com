import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Droplets, Building2 } from "lucide-react";
import { CallNowButton } from "@/components/CallNowButton";
import { PageBanner } from "@/components/PageBanner";
import { RichText } from "@/components/RichText";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/Reveal";
import { CallerPrepBox } from "@/components/CallerPrepBox";
import { JsonLd } from "@/components/JsonLd";
import {
  LOCATIONS,
  LOCATIONS_HUB_METADATA,
  LOCATIONS_HUB_INTRO,
  LOCATIONS_HUB_SECTIONS,
  LOCATIONS_HUB_NEIGHBORHOOD_TABLE,
} from "@/data/locations";
import { HOME_CALLER_PREP } from "@/data/home";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: LOCATIONS_HUB_METADATA.title },
  description: LOCATIONS_HUB_METADATA.description,
  alternates: { canonical: "/locations" },
};

export default function LocationsPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_CONFIG.domain}/` },
      { "@type": "ListItem", position: 2, name: "Locations", item: `${SITE_CONFIG.domain}/locations` },
    ],
  };

  return (
    <div className="bg-white">
      <JsonLd data={breadcrumbSchema} />

      {/* FULL-WIDTH BANNER WITH VISIBLE BACKGROUND IMAGE */}
      <PageBanner
        backgroundImage="/images/stocked-van.jpg"
        backgroundAlt="Fully stocked Jurupa Valley plumbing service van ready for dispatch across local neighborhoods"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Locations" },
        ]}
        badge={
          <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-950/65 border border-amber-300/35 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-300 backdrop-blur-xs">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            5 Dedicated Local Markets • 92509 &amp; 91752
          </span>
        }
        title="Jurupa Valley Plumbing Service Areas"
        description="Local knowledge matters. Explore our five hyper-local Jurupa Valley district guides covering Mira Loma, Rubidoux, Pedley, Glen Avon, and Jurupa Hills with direct 24/7 phone-only dispatch."
        actions={
          <>
            <CallNowButton variant="emergency" pulse />
            <Link
              href="/services"
              className="body-link-dark inline-flex items-center gap-1.5 text-sm"
            >
              <span>Browse All 9 Plumbing Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </>
        }
      />

      {/* INTRO */}
      <section className="mx-auto max-w-5xl px-4 pt-14 pb-8 sm:px-6 lg:px-8">
        <Reveal>
          <RichText paragraphs={LOCATIONS_HUB_INTRO} />
        </Reveal>
      </section>

      {/* 5 LOCATION SUB-PAGE CARDS */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <StaggerGrid className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {LOCATIONS.map((loc) => (
            <StaggerItem key={loc.slug}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-amber-300 hover:shadow-xl">
                <div className="relative h-52 w-full overflow-hidden">
                  <Image
                    src={loc.image}
                    alt={loc.imageAlt}
                    width={700}
                    height={460}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-navy-900/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                    ZIP {loc.zipCode}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="font-display text-2xl font-extrabold text-navy-900">
                    <Link
                      href={`/locations/${loc.slug}`}
                      className="hover:text-orange-600 transition-colors"
                    >
                      {loc.cityState}
                    </Link>
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {loc.shortSummary}
                  </p>
                  <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
                    <p className="flex items-start gap-2">
                      <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-700" aria-hidden="true" />
                      <span>
                        <strong className="text-navy-900">Corridors:</strong> {loc.corridors}
                      </span>
                    </p>
                    <p className="flex items-start gap-2">
                      <Droplets className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-600" aria-hidden="true" />
                      <span>
                        <strong className="text-navy-900">Water District:</strong> {loc.waterProvider}
                      </span>
                    </p>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-5">
                    <Link
                      href={`/locations/${loc.slug}`}
                      className="body-link inline-flex items-center gap-1.5 text-sm"
                    >
                      <span>View {loc.name} Guide</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <CallNowButton variant="compact" />
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* NEIGHBORHOOD PLUMBING PROFILE COMPARISON TABLE */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Reveal className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
          <h2 className="font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
            Jurupa Valley District Plumbing Profile at a Glance
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Compare typical housing ages and most frequent residential/commercial plumbing calls across our five primary markets:
          </p>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-navy-900 text-white">
                  <th className="px-5 py-3.5 font-display font-bold">District</th>
                  <th className="px-5 py-3.5 font-display font-bold">Predominant Housing &amp; Era</th>
                  <th className="px-5 py-3.5 font-display font-bold">Most Frequent Plumbing Calls</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {LOCATIONS_HUB_NEIGHBORHOOD_TABLE.map((row) => (
                  <tr key={row.district} className="hover:bg-amber-50/40">
                    <td className="px-5 py-4 font-semibold">
                      <Link href={row.slug} className="body-link">
                        {row.district}
                      </Link>
                    </td>
                    <td className="px-5 py-4 text-slate-700">{row.housingEra}</td>
                    <td className="px-5 py-4 text-slate-700">{row.topIssues}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>

      {/* DEEP LOCALIZED EDITORIAL SECTIONS */}
      <section className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:px-6 lg:px-8">
        {LOCATIONS_HUB_SECTIONS.map((sec, idx) => (
          <Reveal key={sec.heading}>
            <div className="grid items-start gap-10 lg:grid-cols-12">
              <div className={`lg:col-span-5 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-lg">
                  <Image
                    src={sec.image}
                    alt={sec.imageAlt}
                    width={900}
                    height={600}
                    className="h-[260px] w-full object-cover sm:h-[330px]"
                  />
                </div>
              </div>
              <div className={`lg:col-span-7 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                <h2 className="font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
                  {sec.heading}
                </h2>
                <RichText paragraphs={sec.paragraphs} className="mt-4" />
              </div>
            </div>
          </Reveal>
        ))}

        <CallerPrepBox
          serviceContext="Local Jurupa Valley Dispatch"
          whenToCall={HOME_CALLER_PREP.whenToCall}
          whatToHaveReady={HOME_CALLER_PREP.whatToHaveReady}
        />
      </section>
    </div>
  );
}
