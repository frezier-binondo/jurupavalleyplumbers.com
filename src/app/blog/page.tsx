import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, Clock, CheckCircle2 } from "lucide-react";
import { CallNowButton } from "@/components/CallNowButton";
import { PageBanner } from "@/components/PageBanner";
import { RichText } from "@/components/RichText";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/Reveal";
import { CallerPrepBox } from "@/components/CallerPrepBox";
import { JsonLd } from "@/components/JsonLd";
import { BLOG_HUB_METADATA, BLOG_HUB_EDITORIAL, BLOG_POSTS } from "@/data/blog";
import { HOME_CALLER_PREP } from "@/data/home";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: BLOG_HUB_METADATA.title },
  description: BLOG_HUB_METADATA.description,
  alternates: { canonical: "/blog" },
};

const SEASONAL_CHECKLIST = [
  {
    season: "Summer High-Heat Months (June – September)",
    tips: "Verify outdoor hose-bib backflow preventers and yard main pressure as irrigation cycles peak across Mira Loma and Pedley. Check garage water heaters for weeping relief valves caused by elevated summer ambient temperatures and thermal expansion.",
  },
  {
    season: "Fall Preparation (October – November)",
    tips: "Flush storage tank water heaters or descale tankless heat exchangers before cooler incoming groundwater increases heating demand. Inspect tree-lined front yards in Rubidoux and Glen Avon for early slow-drain symptoms ahead of holiday cooking.",
  },
  {
    season: "Winter Rainstorms (December – March)",
    tips: "Watch ground-floor drains carefully during heavy Riverside County rainfall—saturated soils shift clay sewer hubs and expose hairline cracks. Know your main shutoff valve location and keep exterior cleanouts unobstructed.",
  },
  {
    season: "Spring Plumbing Audit (April – May)",
    tips: "Test your home's static water pressure (especially in Jurupa Hills), inspect braided washing machine and under-sink supply hoses for bulges or rust, and drop food coloring into toilet tanks to catch silent flapper leaks early.",
  },
];

export default function BlogPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_CONFIG.domain}/` },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_CONFIG.domain}/blog` },
    ],
  };

  const featured = BLOG_POSTS[0];

  return (
    <div className="bg-white">
      <JsonLd data={breadcrumbSchema} />

      {/* FULL-WIDTH BANNER WITH VISIBLE BACKGROUND IMAGE */}
      <PageBanner
        backgroundImage="/images/sewer-camera.jpg"
        backgroundAlt="Plumbing specialist performing video drain diagnostics for Jurupa Valley homeowners"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog" },
        ]}
        badge={
          <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-950/65 border border-amber-300/35 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-300 backdrop-blur-xs">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Local Homeowner Plumbing Library
          </span>
        }
        title="Jurupa Valley Plumbing Blog & Diagnostic Guides"
        description="Clear, field-tested explanations of slab leaks, hard water scale, main sewer clearing, and emergency shutoff readiness written specifically for Jurupa Valley, CA homes."
        actions={<CallNowButton variant="emergency" pulse />}
      />

      {/* EDITORIAL OVERVIEW */}
      <section className="mx-auto max-w-5xl px-4 pt-14 pb-8 sm:px-6 lg:px-8">
        <Reveal>
          <RichText paragraphs={BLOG_HUB_EDITORIAL} />
        </Reveal>
      </section>

      {/* FEATURED ARTICLE */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <Reveal>
          <article className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-md lg:grid lg:grid-cols-12">
            <div className="relative h-64 lg:col-span-6 lg:h-auto">
              <Image
                src={featured.image}
                alt={featured.imageAlt}
                width={900}
                height={600}
                priority
                className="h-full w-full object-cover"
              />
              <span className="absolute left-4 top-4 rounded-full bg-orange-600 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                Featured Guide • {featured.category}
              </span>
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-6">
              <div className="flex items-center gap-4 text-xs font-semibold text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {featured.publishedDate}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {featured.readTime}
                </span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
                <Link href={`/blog/${featured.slug}`} className="hover:text-orange-600 transition-colors">
                  {featured.title}
                </Link>
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-700 sm:text-base">
                {featured.excerpt}
              </p>
              <ul className="mt-4 space-y-2 text-xs text-slate-700 sm:text-sm">
                {featured.takeaways.slice(0, 2).map((tk) => (
                  <li key={tk} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-700" aria-hidden="true" />
                    <span>{tk}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  href={`/blog/${featured.slug}`}
                  className="body-link inline-flex items-center gap-1.5 text-sm sm:text-base"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <CallNowButton variant="compact" />
              </div>
            </div>
          </article>
        </Reveal>
      </section>

      {/* ALL BLOG ARTICLES GRID */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
          All Jurupa Valley Plumbing Guides
        </h2>
        <StaggerGrid className="mt-7 grid gap-7 md:grid-cols-2">
          {BLOG_POSTS.map((post) => (
            <StaggerItem key={post.slug}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:-translate-y-1 hover:border-amber-300 hover:shadow-lg">
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    width={720}
                    height={460}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-navy-900/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                    {post.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
                    <span>{post.publishedDate}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-extrabold text-navy-900">
                    <Link href={`/blog/${post.slug}`} className="hover:text-orange-600 transition-colors">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {post.excerpt}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-xs text-slate-700">
                    {post.takeaways.slice(0, 2).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-600" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex items-center justify-between pt-5">
                    <Link
                      href={`/blog/${post.slug}`}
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

      {/* YEAR-ROUND JURUPA VALLEY PLUMBING MAINTENANCE CALENDAR */}
      <section className="border-t border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
              Year-Round Jurupa Valley Home Plumbing Maintenance Calendar
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">
              Proactive seasonal checks prevent costly midnight surprises. Use this Riverside County checklist alongside our{" "}
              <Link href="/services/leak-detection" className="body-link">
                leak detection
              </Link>
              ,{" "}
              <Link href="/services/drain-cleaning" className="body-link">
                drain cleaning
              </Link>
              , and{" "}
              <Link href="/services/water-heater-repair" className="body-link">
                water heater repair
              </Link>{" "}
              guides:
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {SEASONAL_CHECKLIST.map((item) => (
                <div
                  key={item.season}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <h3 className="font-display text-lg font-extrabold text-navy-900">
                    {item.season}
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-slate-700">{item.tips}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <CallerPrepBox
            serviceContext="Jurupa Valley Plumbing Questions"
            whenToCall={HOME_CALLER_PREP.whenToCall}
            whatToHaveReady={HOME_CALLER_PREP.whatToHaveReady}
          />
        </div>
      </section>
    </div>
  );
}
