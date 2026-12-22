import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, Clock } from "lucide-react";
import { CallNowButton } from "@/components/CallNowButton";
import { PageBanner } from "@/components/PageBanner";
import { RichText } from "@/components/RichText";
import { Reveal } from "@/components/Reveal";
import { CallerPrepBox } from "@/components/CallerPrepBox";
import { JsonLd } from "@/components/JsonLd";
import { BLOG_POSTS } from "@/data/blog";
import { HOME_CALLER_PREP } from "@/data/home";
import { SITE_CONFIG } from "@/lib/site";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return {};

  return {
    title: { absolute: post.seoTitle },
    description: post.metaDescription,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const otherPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.publishedDate,
    image: `${SITE_CONFIG.domain}${post.image}`,
    author: {
      "@type": "Organization",
      name: SITE_CONFIG.brandName,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.domain,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_CONFIG.domain}/` },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_CONFIG.domain}/blog` },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `${SITE_CONFIG.domain}/blog/${post.slug}`,
      },
    ],
  };

  return (
    <div className="bg-white">
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* FULL-WIDTH BANNER WITH VISIBLE BACKGROUND IMAGE */}
      <PageBanner
        backgroundImage={post.image}
        backgroundAlt={post.imageAlt}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: post.category },
        ]}
        badge={
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-amber-300">
            <span className="rounded-full bg-navy-950/65 border border-amber-300/35 px-3 py-1 uppercase tracking-wider backdrop-blur-xs">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-navy-950/55 px-3 py-1 text-slate-100">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              {post.publishedDate}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-navy-950/55 px-3 py-1 text-slate-100">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {post.readTime}
            </span>
          </div>
        }
        title={post.title}
        description={post.excerpt}
        actions={<CallNowButton variant="emergency" pulse />}
      />

      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-lg">
          <Image
            src={post.image}
            alt={post.imageAlt}
            width={1100}
            height={680}
            priority
            className="h-[260px] w-full object-cover sm:h-[420px]"
          />
        </div>

        {/* Key Takeaways Box */}
        <Reveal className="mt-8 rounded-2xl border border-sky-200 bg-sky-50/70 p-6">
          <h2 className="font-display text-lg font-extrabold text-navy-900">
            Quick Homeowner Takeaways
          </h2>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-700 sm:text-base">
            {post.takeaways.map((tk) => (
              <li key={tk} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-sky-700" aria-hidden="true" />
                <span>{tk}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Article Sections */}
        <div className="mt-10 space-y-10">
          {post.sections.map((section) => (
            <Reveal key={section.heading}>
              <h2 className="font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
                {section.heading}
              </h2>
              <RichText paragraphs={section.paragraphs} className="mt-4" />
            </Reveal>
          ))}
        </div>

        <CallerPrepBox
          serviceContext={post.category}
          whenToCall={HOME_CALLER_PREP.whenToCall}
          whatToHaveReady={HOME_CALLER_PREP.whatToHaveReady}
        />

        {/* Related Blog Articles */}
        <section className="mt-12 border-t border-slate-200 pt-10">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-extrabold text-navy-900">
              More Jurupa Valley Plumbing Guides
            </h2>
            <Link href="/blog" className="body-link inline-flex items-center gap-1 text-sm">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Blog Posts</span>
            </Link>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            {otherPosts.map((other) => (
              <div
                key={other.slug}
                className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50 p-5"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
                  {other.category}
                </span>
                <h3 className="mt-2 font-display text-base font-extrabold text-navy-900">
                  <Link href={`/blog/${other.slug}`} className="hover:text-orange-600">
                    {other.title}
                  </Link>
                </h3>
                <Link
                  href={`/blog/${other.slug}`}
                  className="body-link mt-auto inline-flex items-center gap-1 pt-4 text-xs"
                >
                  <span>Read Article</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
          <div className="mt-8 flex justify-center">
            <CallNowButton variant="primary" />
          </div>
        </section>
      </article>
    </div>
  );
}
