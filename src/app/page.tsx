import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  ShieldCheck,
  Wrench,
  BookOpen,
} from "lucide-react";
import { CallNowButton } from "@/components/CallNowButton";
import { PageBanner } from "@/components/PageBanner";
import { RichText } from "@/components/RichText";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/Reveal";
import { CallerPrepBox } from "@/components/CallerPrepBox";
import {
  HOME_METADATA,
  HOME_INTRO_PARAGRAPHS,
  HOME_SECTIONS,
  HOME_CALLER_PREP,
  HOME_TRUST_METRICS,
} from "@/data/home";
import { SERVICES } from "@/data/services";
import { LOCATIONS } from "@/data/locations";
import { BLOG_POSTS } from "@/data/blog";
import { FAQ_ITEMS } from "@/data/faq";

export const metadata: Metadata = {
  title: {
    absolute: HOME_METADATA.title,
  },
  description: HOME_METADATA.description,
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* FULL-WIDTH HERO BANNER WITH VISIBLE BACKGROUND IMAGE */}
      <PageBanner
        tall
        backgroundImage="/images/under-sink-repair.jpg"
        backgroundAlt="Licensed Jurupa Valley plumber repairing under-sink kitchen drain and water pipes"
        objectPosition="object-[center_45%]"
        badge={
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-navy-950/65 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-300 backdrop-blur-xs">
            <span className="h-2 w-2 rounded-full bg-amber-400 animate-ping" />
            24/7 Local Phone-Only Plumbing Dispatch • 92509 &amp; 91752
          </div>
        }
        title={
          <>
            Trusted Plumbers in{" "}
            <span className="bg-gradient-to-r from-amber-300 via-orange-300 to-amber-200 bg-clip-text text-transparent">
              Jurupa Valley, CA
            </span>
          </>
        }
        description="Burst pipes, backed-up main drains, hidden slab leaks, and failed water heaters cannot wait on an email form. Speak directly with local Jurupa Valley plumbing dispatch for immediate valve shutoff guidance and fast on-site diagnostics across Mira Loma, Rubidoux, Pedley, Glen Avon, and Jurupa Hills."
        actions={
          <>
            <CallNowButton variant="emergency" pulse />
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-xl border border-white/50 bg-navy-950/50 px-6 py-4 font-display text-base font-bold text-white backdrop-blur-sm transition hover:bg-white hover:text-navy-900"
            >
              <span>Explore 9 Core Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </>
        }
        footerStrip={
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="flex items-center gap-2.5 text-sm font-medium text-white drop-shadow-xs">
              <Clock className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
              <span>24/7 Emergency Response</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm font-medium text-white drop-shadow-xs">
              <ShieldCheck className="h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
              <span>Code-Compliant Repairs</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm font-medium text-white drop-shadow-xs">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
              <span>Phone-Only • Zero Forms</span>
            </div>
          </div>
        }
      />

      {/* TRUST METRICS BAR */}
      <section className="border-b border-slate-200 bg-slate-50 pt-10 pb-8 sm:pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerGrid className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {HOME_TRUST_METRICS.map((item) => (
              <StaggerItem
                key={item.label}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <p className="font-display text-2xl font-extrabold text-orange-600 sm:text-3xl">
                  {item.value}
                </p>
                <p className="mt-1 font-display text-sm font-bold text-navy-900">
                  {item.label}
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-600">{item.detail}</p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* INTRO OVERVIEW */}
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <Reveal>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sky-800">
            Local Riverside County Expertise
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-navy-900 sm:text-4xl">
            Complete Residential &amp; Commercial Plumbing in Jurupa Valley, CA
          </h2>
          <RichText paragraphs={HOME_INTRO_PARAGRAPHS} className="mt-5" />
        </Reveal>
      </section>

      {/* 9 CORE SERVICES SILO GRID */}
      <section className="border-y border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-800">
                <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                9 Specialized Service Silos
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-navy-900 sm:text-4xl">
                Core Plumbing Services Across Jurupa Valley
              </h2>
              <p className="mt-2 max-w-2xl text-slate-600">
                Select any specialty below to see exact warning signs, diagnostic methods, repair options, and what to have ready before calling.
              </p>
            </div>
            <Link
              href="/services"
              className="body-link inline-flex items-center gap-1.5 text-sm sm:text-base"
            >
              <span>View Full Services Hub</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <StaggerGrid className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <StaggerItem key={service.slug}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-amber-300 hover:shadow-lg">
                  <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      width={600}
                      height={400}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-navy-900/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-300 backdrop-blur-xs">
                      {service.heroBadge}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-extrabold text-navy-900">
                      <Link
                        href={`/services/${service.slug}`}
                        className="hover:text-orange-600 transition-colors"
                      >
                        {service.name}
                      </Link>
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-6 text-slate-600">
                      {service.shortTagline}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                      <Link
                        href={`/services/${service.slug}`}
                        className="body-link inline-flex items-center gap-1.5 text-sm"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      <CallNowButton variant="compact" />
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* DEEP LOCALIZED EDITORIAL SECTIONS WITH RELATED IMAGES */}
      <section className="mx-auto max-w-7xl space-y-20 px-4 py-16 sm:px-6 lg:px-8">
        {HOME_SECTIONS.map((section, idx) => {
          const reverse = idx % 2 === 1;
          return (
            <Reveal key={section.id}>
              <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
                <div className={`lg:col-span-5 ${reverse ? "lg:order-2" : ""}`}>
                  <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-lg">
                    <Image
                      src={section.image}
                      alt={section.imageAlt}
                      width={900}
                      height={600}
                      className="h-[280px] w-full object-cover sm:h-[360px]"
                    />
                  </div>
                  <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
                      Need Immediate Advice?
                    </p>
                    <p className="mt-1 text-sm text-slate-700">
                      Skip the guesswork—tap Call Now to describe what you are seeing and get local Jurupa Valley dispatch immediately.
                    </p>
                    <div className="mt-3">
                      <CallNowButton variant="compact" />
                    </div>
                  </div>
                </div>
                <div className={`lg:col-span-7 ${reverse ? "lg:order-1" : ""}`}>
                  <span className="inline-flex rounded-full bg-sky-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sky-800">
                    {section.eyebrow}
                  </span>
                  <h2 className="mt-3 font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
                    {section.heading}
                  </h2>
                  <RichText paragraphs={section.paragraphs} className="mt-4" />
                </div>
              </div>
            </Reveal>
          );
        })}

        {/* CALLER PREPARATION BOX */}
        <CallerPrepBox
          serviceContext="Plumbing Service in Jurupa Valley"
          whenToCall={HOME_CALLER_PREP.whenToCall}
          whatToHaveReady={HOME_CALLER_PREP.whatToHaveReady}
        />
      </section>

      {/* 5 NEARBY MARKETS / LOCATIONS SILO */}
      <section className="border-y border-slate-200 bg-navy-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                5 Dedicated Local Markets
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
                Jurupa Valley Neighborhoods We Serve Daily
              </h2>
              <p className="mt-2 max-w-2xl text-slate-300">
                Every district in ZIP codes 92509 and 91752 has distinct pipe eras, water providers, and soil traits. Explore your local neighborhood guide below.
              </p>
            </div>
            <Link
              href="/locations"
              className="body-link-dark inline-flex items-center gap-1.5 text-sm sm:text-base"
            >
              <span>All Jurupa Valley Locations</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <StaggerGrid className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {LOCATIONS.map((loc) => (
              <StaggerItem key={loc.slug}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/15 bg-navy-800/80 transition-all hover:-translate-y-1 hover:border-amber-400/60">
                  <div className="relative h-36 w-full overflow-hidden">
                    <Image
                      src={loc.image}
                      alt={loc.imageAlt}
                      width={500}
                      height={340}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute right-2.5 top-2.5 rounded-md bg-navy-950/85 px-2 py-0.5 text-[11px] font-bold text-amber-300">
                      {loc.zipCode}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="font-display text-lg font-extrabold text-white">
                      {loc.cityState}
                    </h3>
                    <p className="mt-1.5 flex-1 text-xs leading-5 text-slate-300">
                      {loc.shortSummary}
                    </p>
                    <Link
                      href={`/locations/${loc.slug}`}
                      className="body-link-dark mt-4 inline-flex items-center gap-1 text-xs"
                    >
                      <span>Local Guide</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* BLOG & FAQ PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sky-800">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    Homeowner Guides
                  </span>
                  <h2 className="mt-2 font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
                    Latest From the Jurupa Valley Plumbing Blog
                  </h2>
                </div>
                <Link href="/blog" className="body-link text-sm shrink-0">
                  All Articles
                </Link>
              </div>
            </Reveal>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {BLOG_POSTS.slice(0, 2).map((post) => (
                <article
                  key={post.slug}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:shadow-md"
                >
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    width={600}
                    height={380}
                    className="h-40 w-full object-cover"
                  />
                  <div className="p-5">
                    <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
                      {post.category} • {post.readTime}
                    </span>
                    <h3 className="mt-1.5 font-display text-base font-extrabold text-navy-900">
                      <Link href={`/blog/${post.slug}`} className="hover:text-orange-600">
                        {post.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-slate-600">
                      {post.excerpt}
                    </p>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="body-link mt-3 inline-flex items-center gap-1 text-xs"
                    >
                      <span>Read Guide</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.08}>
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
                <span className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-800">
                  Quick Answers
                </span>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-navy-900">
                  Common Caller Questions
                </h2>
                <div className="mt-5 space-y-4">
                  {FAQ_ITEMS.slice(0, 3).map((faq) => (
                    <div key={faq.question} className="border-b border-slate-200 pb-4 last:border-0 last:pb-0">
                      <h3 className="font-display text-sm font-bold text-navy-900">
                        {faq.question}
                      </h3>
                      <p className="mt-1.5 text-xs leading-6 text-slate-600">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-2">
                  <Link href="/faq" className="body-link text-sm">
                    Read All 10 FAQs →
                  </Link>
                  <CallNowButton variant="compact" />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* BOTTOM CONVERSION BAND */}
      <section className="bg-gradient-to-r from-navy-900 via-navy-800 to-sky-900 py-14 text-white">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
          <div>
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
              Have a Plumbing Problem in Jurupa Valley Right Now?
            </h2>
            <p className="mt-2 text-sm text-slate-200 sm:text-base">
              No contact forms, no call-back delays. Tap Call Now to connect straight to local 24/7 dispatch.
            </p>
          </div>
          <CallNowButton variant="emergency" pulse className="shrink-0" />
        </div>
      </section>
    </div>
  );
}
