import type { Metadata } from "next";
import Link from "next/link";
import { HelpCircle, ArrowRight } from "lucide-react";
import { CallNowButton } from "@/components/CallNowButton";
import { PageBanner } from "@/components/PageBanner";
import { RichText } from "@/components/RichText";
import { Reveal } from "@/components/Reveal";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CallerPrepBox } from "@/components/CallerPrepBox";
import { JsonLd } from "@/components/JsonLd";
import { FAQ_METADATA, FAQ_INTRO, FAQ_ITEMS } from "@/data/faq";
import { HOME_CALLER_PREP } from "@/data/home";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: FAQ_METADATA.title },
  description: FAQ_METADATA.description,
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_CONFIG.domain}/` },
      { "@type": "ListItem", position: 2, name: "FAQ", item: `${SITE_CONFIG.domain}/faq` },
    ],
  };

  return (
    <div className="bg-white">
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* FULL-WIDTH BANNER WITH VISIBLE BACKGROUND IMAGE */}
      <PageBanner
        backgroundImage="/images/plumber-handshake.jpg"
        backgroundAlt="Friendly Jurupa Valley plumber greeting a homeowner in a bright modern kitchen"
        objectPosition="object-[center_25%]"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "FAQ" },
        ]}
        badge={
          <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-950/65 border border-amber-300/35 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-300 backdrop-blur-xs">
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            10 Essential Local Answers
          </span>
        }
        title="Jurupa Valley Plumbing Frequently Asked Questions"
        description="Straightforward answers on burst pipes, slab leaks, drain clearing, hard water heaters, permits, and how our phone-only dispatch works across 92509 and 91752."
        actions={
          <>
            <CallNowButton variant="emergency" pulse />
            <Link
              href="/services"
              className="body-link-dark inline-flex items-center gap-1.5 text-sm"
            >
              <span>Browse All 9 Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </>
        }
      />

      {/* INTRO + 10 FAQS */}
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <Reveal>
          <RichText paragraphs={FAQ_INTRO} />
        </Reveal>

        <Reveal className="mt-10">
          <h2 className="mb-6 font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
            Top 10 Plumbing Questions &amp; Answers for Jurupa Valley, CA
          </h2>
          <FaqAccordion items={FAQ_ITEMS} />
        </Reveal>

        {/* Static SEO-accessible summary note + Caller Prep */}
        <CallerPrepBox
          serviceContext="Your Plumbing Question"
          whenToCall={HOME_CALLER_PREP.whenToCall}
          whatToHaveReady={HOME_CALLER_PREP.whatToHaveReady}
        />
      </section>
    </div>
  );
}
