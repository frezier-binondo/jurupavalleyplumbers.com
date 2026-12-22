import type { Metadata } from "next";
import Link from "next/link";
import {
  Clock,
  ExternalLink,
  MapPin,
  PhoneCall,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { CallNowButton } from "@/components/CallNowButton";
import { PageBanner } from "@/components/PageBanner";
import { RichText, type RichParagraph } from "@/components/RichText";
import { Reveal } from "@/components/Reveal";
import { CallerPrepBox } from "@/components/CallerPrepBox";
import { JsonLd } from "@/components/JsonLd";
import { LOCATIONS } from "@/data/locations";
import { HOME_CALLER_PREP } from "@/data/home";
import { AUTHORITY_LINKS, SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Contact Jurupa Valley Plumbers | 24/7 Phone-Only Dispatch & Service Map",
  },
  description:
    "Need immediate plumbing help in Jurupa Valley, CA? Phone-only 24/7 dispatch with zero web forms. View our live Jurupa Valley service map, shutoff steps, and tap Call Now.",
  alternates: { canonical: "/contact" },
};

const CONTACT_EDITORIAL: RichParagraph[] = [
  [
    "Jurupa Valley Plumbers is intentionally a phone-only plumbing service. You will not find a slow web lead form or automated email ticket queue on this page—because when water is leaking under a slab, a main sewer lateral backs up, or a water heater quits, waiting hours for an inbox response risks serious property damage.",
  ],
  [
    "One quick phone call connects you directly to our local dispatch team serving every corner of Jurupa Valley (ZIP codes 92509 and 91752). Whether you need rapid ",
    { text: "24/7 emergency plumbing", href: "/services/emergency-plumbing" },
    ", camera-verified ",
    { text: "drain cleaning", href: "/services/drain-cleaning" },
    ", non-invasive ",
    { text: "electronic leak detection", href: "/services/leak-detection" },
    ", or same-day ",
    { text: "water heater repair", href: "/services/water-heater-repair" },
    ", speaking live lets us walk you through immediate shutoff safety and dispatch a properly stocked service vehicle right away.",
  ],
  [
    "Our technicians cover residential homes, ranches, and businesses across ",
    { text: "Mira Loma", href: "/locations/mira-loma-ca" },
    ", ",
    { text: "Rubidoux", href: "/locations/rubidoux-ca" },
    ", ",
    { text: "Pedley", href: "/locations/pedley-ca" },
    ", ",
    { text: "Glen Avon", href: "/locations/glen-avon-ca" },
    ", and ",
    { text: "Jurupa Hills", href: "/locations/jurupa-hills-ca" },
    ". For homeowners checking California contractor licensing standards or municipal permitting procedures before major pipe or gas replacements, you can review official resources through the ",
    { text: AUTHORITY_LINKS.cslb.label, href: AUTHORITY_LINKS.cslb.url, external: true },
    " and the ",
    { text: AUTHORITY_LINKS.cityPermits.label, href: AUTHORITY_LINKS.cityPermits.url, external: true },
    ".",
  ],
  [
    "What happens during your two-minute phone call? First, our local coordinator checks safety immediately—confirming whether active water flow is shut off or whether gas odors require evacuation and utility clearance first. Second, we ask where your property sits relative to Jurupa Valley's main corridors (Mission Boulevard, Limonite Avenue, Van Buren Boulevard, Etiwanda Avenue, or Country Village Road) and whether the symptom affects one fixture or the entire structure. Third, we dispatch a stocked service vehicle equipped for your exact issue—from acoustic slab leak detectors and fiber-optic sewer cameras to commercial hydro jetters and replacement valves.",
  ],
];

export default function ContactPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_CONFIG.domain}/` },
      { "@type": "ListItem", position: 2, name: "Contact Us", item: `${SITE_CONFIG.domain}/contact` },
    ],
  };

  return (
    <div className="bg-white">
      <JsonLd data={breadcrumbSchema} />

      {/* FULL-WIDTH BANNER WITH VISIBLE BACKGROUND IMAGE */}
      <PageBanner
        backgroundImage="/images/plumber-van-hero.jpg"
        backgroundAlt="Jurupa Valley Plumbers technician and service van ready for immediate 24/7 phone dispatch"
        objectPosition="object-[center_25%]"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact Us" },
        ]}
        badge={
          <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-950/65 border border-amber-300/35 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-300 backdrop-blur-xs">
            <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
            Direct Phone-Only Dispatch • No Web Forms
          </span>
        }
        title="Contact Jurupa Valley Plumbers"
        description="Speak directly with our 24/7 Jurupa Valley plumbing dispatch. Fast mobile tap-to-call service for homes, ranches, and businesses throughout 92509 and 91752."
        actions={
          <>
            <CallNowButton variant="emergency" pulse />
            <a
              href={SITE_CONFIG.mapShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="body-link-dark inline-flex items-center gap-1.5 text-sm"
            >
              <span>Open Jurupa Valley Map</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </>
        }
      />

      {/* PHONE-ONLY DISPATCH CARDS + LIVE MAP */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Direct Dispatch Details (NO FORMS) */}
          <Reveal className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border-2 border-orange-200 bg-gradient-to-br from-amber-50 via-white to-orange-50/50 p-7 shadow-md">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-orange-800">
                Fastest Response
              </span>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
                Tap to Speak Directly With Local Dispatch
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-700 sm:text-base">
                We keep our site phone-only so you never wait on contact-form replies while water or sewage is threatening your property. Tap below from your mobile or desktop phone app to connect immediately.
              </p>
              <div className="mt-6">
                <CallNowButton variant="emergency" pulse className="w-full" />
              </div>

              <div className="mt-6 space-y-3 border-t border-orange-200/70 pt-5 text-sm text-slate-700">
                <p className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 text-orange-600 shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="text-navy-900">Hours:</strong> {SITE_CONFIG.hours}
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-sky-700 shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="text-navy-900">Coverage:</strong> Jurupa Valley, CA (92509 &amp; 91752)
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-700 shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="text-navy-900">Dispatch Style:</strong> Phone-Only • Zero Lead Forms
                  </span>
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="font-display text-lg font-extrabold text-navy-900">
                Jurupa Valley Districts Covered Daily
              </h3>
              <ul className="mt-4 space-y-2.5">
                {LOCATIONS.map((loc) => (
                  <li key={loc.slug} className="flex items-center justify-between text-sm">
                    <Link href={`/locations/${loc.slug}`} className="body-link">
                      {loc.cityState} ({loc.zipCode})
                    </Link>
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Right: Interactive Embedded Google Map */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-navy-900 px-6 py-4 text-white">
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-amber-400" aria-hidden="true" />
                  <h2 className="font-display text-lg font-bold">
                    Jurupa Valley, CA Live Service Map
                  </h2>
                </div>
                <a
                  href={SITE_CONFIG.mapShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="body-link-dark inline-flex items-center gap-1.5 text-xs sm:text-sm"
                >
                  <span>View on Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="flex-1 min-h-[380px] bg-slate-100">
                <iframe
                  title="Jurupa Valley Plumbers Interactive Service Area Map"
                  src={SITE_CONFIG.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block h-[400px] w-full lg:h-full lg:min-h-[460px]"
                />
              </div>

              <div className="border-t border-slate-200 bg-slate-50 px-6 py-4 text-xs leading-6 text-slate-600 sm:text-sm">
                Dispatching along SR-60, I-15, Limonite Ave, Mission Blvd, Van Buren Blvd, Etiwanda Ave, and Rubidoux Blvd across all Jurupa Valley neighborhoods.
              </div>
            </div>
          </Reveal>
        </div>

        {/* EDITORIAL EXPLANATION */}
        <Reveal className="mt-14 rounded-3xl border border-slate-200 bg-white p-6 sm:p-10">
          <h2 className="font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
            How Our Phone-Only Jurupa Valley Dispatch Works
          </h2>
          <RichText paragraphs={CONTACT_EDITORIAL} className="mt-4" />
          <div className="mt-6 flex flex-wrap gap-4 border-t border-slate-100 pt-6">
            <Link href="/faq" className="body-link inline-flex items-center gap-1 text-sm">
              <span>Read 10 Common Caller FAQs</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link href="/blog" className="body-link inline-flex items-center gap-1 text-sm">
              <span>Read Local Plumbing Blog Guides</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        {/* CALLER PREP BOX */}
        <CallerPrepBox
          serviceContext="Calling Jurupa Valley Plumbers"
          whenToCall={HOME_CALLER_PREP.whenToCall}
          whatToHaveReady={HOME_CALLER_PREP.whatToHaveReady}
        />
      </section>
    </div>
  );
}
