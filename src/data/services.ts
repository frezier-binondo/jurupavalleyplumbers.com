import type { RichParagraph } from "@/components/RichText";
import { SERVICES_PART_1 } from "@/data/services-part1";
import { SERVICES_PART_2 } from "@/data/services-part2";
import type { ServiceItem } from "@/data/services-types";
import { AUTHORITY_LINKS } from "@/lib/site";

export type { ServiceItem, ServiceSection, ServiceFaq } from "@/data/services-types";

export const SERVICES: ServiceItem[] = [...SERVICES_PART_1, ...SERVICES_PART_2];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export const SERVICES_HUB_METADATA = {
  title: "Plumbing Services in Jurupa Valley, CA",
  description:
    "Explore our 9 core plumbing services in Jurupa Valley, CA—24/7 emergency plumbing, drain cleaning, hydro jetting, sewer repair, water heaters, leak detection, slab leaks, repiping, and gas lines. Call now.",
};

export const SERVICES_HUB_INTRO: RichParagraph[] = [
  [
    "Every plumbing call in Jurupa Valley deserves the right diagnostic equipment—not a one-size-fits-all truck carrying only a handheld drain snake. We organize our local plumbing work into nine focused core specialties built directly around what homes, ranches, and businesses across ZIP codes 92509 and 91752 actually experience every week.",
  ],
  [
    "From urgent middle-of-the-night pipe bursts handled through our ",
    { text: "emergency plumbing dispatch", href: "/services/emergency-plumbing" },
    " to high-pressure ",
    { text: "hydro jetting", href: "/services/hydro-jetting" },
    ", non-invasive ",
    { text: "leak detection", href: "/services/leak-detection" },
    ", and foundation-safe ",
    { text: "slab leak repair", href: "/services/slab-leak-repair" },
    ", every service page below explains the exact symptoms to watch for, why the problem occurs in Inland Empire soil and water conditions, when to call a licensed plumber immediately, and what simple details speed up phone dispatch.",
  ],
];

export const SERVICES_HUB_DEEP_GUIDE: { heading: string; paragraphs: RichParagraph[] }[] = [
  {
    heading: "Matching the Right Plumbing Silo to Your Symptom",
    paragraphs: [
      [
        "Homeowners often aren't sure which specialty fits what they are seeing—and that is completely normal. If water is actively spraying or wastewater is overflowing indoors right now, skip straight to tapping Call Now for ",
        { text: "24/7 emergency plumbing", href: "/services/emergency-plumbing" },
        ". If your drains are sluggish or gurgling without active flooding, our ",
        { text: "drain cleaning", href: "/services/drain-cleaning" },
        " and ",
        { text: "sewer line repair", href: "/services/sewer-line-repair" },
        " guides help you distinguish a simple sink trap clog from a root-intruded main sewer lateral.",
      ],
      [
        "Similarly, if your Riverside County water bill spiked unexpectedly or hallway tiles feel unusually warm underfoot, reviewing ",
        { text: "electronic leak detection", href: "/services/leak-detection" },
        " and ",
        { text: "slab leak repair", href: "/services/slab-leak-repair" },
        " shows you how to verify water movement at the street meter in five minutes before our technician arrives. For lukewarm showers, rumbling garage tanks, or tankless error codes, check our ",
        { text: "water heater repair", href: "/services/water-heater-repair" },
        " specialty.",
      ],
    ],
  },
  {
    heading: "Built for Jurupa Valley Housing Eras, Soil & Water Conditions",
    paragraphs: [
      [
        "Because Jurupa Valley spans distinct neighborhoods—from spacious equestrian properties in ",
        { text: "Mira Loma", href: "/locations/mira-loma-ca" },
        " and historic streets in ",
        { text: "Rubidoux", href: "/locations/rubidoux-ca" },
        " to slab-on-grade tracts in ",
        { text: "Pedley", href: "/locations/pedley-ca" },
        ", mixed corridors in ",
        { text: "Glen Avon", href: "/locations/glen-avon-ca" },
        ", and high-pressure slopes in ",
        { text: "Jurupa Hills", href: "/locations/jurupa-hills-ca" },
        "—no two repair calls look identical. A 1960s ranch house with galvanized steel pipes often benefits most from planned ",
        { text: "whole house repiping", href: "/services/whole-house-repiping" },
        ", whereas a hillside residence may simply need a calibrated pressure reducing valve and expansion tank to stop premature fixture leaks.",
      ],
      [
        "Every permitted plumbing replacement—including water heaters, main sewer lines, repipes, and ",
        { text: "gas line repair", href: "/services/gas-line-repair" },
        "—should comply with California Plumbing Code standards and contractor licensing verified through the ",
        { text: AUTHORITY_LINKS.cslb.label, href: AUTHORITY_LINKS.cslb.url, external: true },
        " alongside local inspections from the ",
        { text: AUTHORITY_LINKS.cityPermits.label, href: AUTHORITY_LINKS.cityPermits.url, external: true },
        ".",
      ],
    ],
  },
  {
    heading: "Zero Lead Forms: Why Direct Phone Triage Protects Your Home",
    paragraphs: [
      [
        "Online contact forms slow everything down when a valve is dripping or a main drain is backing up. With phone-only dispatch, you explain what is happening in plain English, receive immediate shutoff guidance if needed, and get matched with a fully stocked local service truck right away. Browse any of our nine service guides below or tap Call Now from your mobile phone to get started.",
      ],
    ],
  },
];
