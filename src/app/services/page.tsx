import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Wrench, ShieldCheck, CheckCircle2 } from "lucide-react";
import { CallNowButton } from "@/components/CallNowButton";
import { PageBanner } from "@/components/PageBanner";
import { RichText } from "@/components/RichText";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/Reveal";
import { CallerPrepBox } from "@/components/CallerPrepBox";
import { JsonLd } from "@/components/JsonLd";
import {
  SERVICES,
  SERVICES_HUB_METADATA,
  SERVICES_HUB_INTRO,
  SERVICES_HUB_DEEP_GUIDE,
} from "@/data/services";
import { HOME_CALLER_PREP } from "@/data/home";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: SERVICES_HUB_METADATA.title },
  description: SERVICES_HUB_METADATA.description,
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_CONFIG.domain}/` },
      { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_CONFIG.domain}/services` },
    ],
  };

  return (
    <div className="bg-white">
      <JsonLd data={breadcrumbSchema} />

      {/* FULL-WIDTH BANNER WITH VISIBLE BACKGROUND IMAGE */}
      <PageBanner
        backgroundImage="/images/copper-soldering.jpg"
        backgroundAlt="Plumber torch-soldering copper water piping inside a Jurupa Valley residence"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
        badge={
          <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-950/65 border border-amber-300/35 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-300 backdrop-blur-xs">
            <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
            9 Specialized Plumbing Silos
          </span>
        }
        title="Plumbing Services in Jurupa Valley, CA"
        description="From urgent burst pipes and main sewer backups to electronic slab leak pinpointing, whole-house repiping, and licensed gas piping—every service starts with one direct phone call."
        actions={
          <>
            <CallNowButton variant="emergency" pulse />
            <Link
              href="/locations"
              className="body-link-dark inline-flex items-center gap-1.5 text-sm"
            >
              <span>Check Your Jurupa Valley Neighborhood</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </>
        }
      />

      {/* INTRO CONTENT */}
      <section className="mx-auto max-w-5xl px-4 pt-14 pb-8 sm:px-6 lg:px-8">
        <Reveal>
          <RichText paragraphs={SERVICES_HUB_INTRO} />
        </Reveal>
      </section>

      {/* 9 CORE SERVICE SUB-PAGES SILO GRID */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <StaggerGrid className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <StaggerItem key={service.slug}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-amber-300 hover:shadow-xl">
                <div className="relative h-52 w-full overflow-hidden bg-slate-100">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    width={700}
                    height={460}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-navy-900/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                    0{index + 1} • {service.heroBadge}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="font-display text-xl font-extrabold text-navy-900">
                    <Link
                      href={`/services/${service.slug}`}
                      className="hover:text-orange-600 transition-colors"
                    >
                      {service.h1}
                    </Link>
                  </h2>
                  <p className="mt-2.5 text-sm leading-6 text-slate-600">
                    {service.shortTagline}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-xs text-slate-700">
                    {service.symptoms.slice(0, 2).map((sym) => (
                      <li key={sym} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-600" aria-hidden="true" />
                        <span>{sym}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                    <Link
                      href={`/services/${service.slug}`}
                      className="body-link inline-flex items-center gap-1.5 text-sm"
                    >
                      <span>Read Full Guide</span>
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

      {/* DEEP LOCALIZED SERVICES GUIDE */}
      <section className="border-t border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-5xl space-y-10 px-4 sm:px-6 lg:px-8">
          {SERVICES_HUB_DEEP_GUIDE.map((block) => (
            <Reveal key={block.heading} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-9">
              <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-700">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Jurupa Valley Diagnostic Standard
              </div>
              <h2 className="font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
                {block.heading}
              </h2>
              <RichText paragraphs={block.paragraphs} className="mt-4" />
            </Reveal>
          ))}

          <CallerPrepBox
            serviceContext="Jurupa Valley Plumbing Services"
            whenToCall={HOME_CALLER_PREP.whenToCall}
            whatToHaveReady={HOME_CALLER_PREP.whatToHaveReady}
          />
        </div>
      </section>
    </div>
  );
}
