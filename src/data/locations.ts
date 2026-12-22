import type { RichParagraph } from "@/components/RichText";
import { LOCATIONS_PART_1 } from "@/data/locations-part1";
import { LOCATIONS_PART_2 } from "@/data/locations-part2";
import type { LocationItem } from "@/data/locations-types";
import { AUTHORITY_LINKS } from "@/lib/site";

export type { LocationItem, LocationSection, LocationFaq } from "@/data/locations-types";

export const LOCATIONS: LocationItem[] = [...LOCATIONS_PART_1, ...LOCATIONS_PART_2];

export function getLocationBySlug(slug: string): LocationItem | undefined {
  return LOCATIONS.find((l) => l.slug === slug);
}

export const LOCATIONS_HUB_METADATA = {
  title: "Jurupa Valley Plumbing Service Areas",
  description:
    "Explore our 5 localized plumbing service areas across Jurupa Valley, CA—Mira Loma, Rubidoux, Pedley, Glen Avon, and Jurupa Hills. Fast 24/7 phone-only dispatch. Call now.",
};

export const LOCATIONS_HUB_INTRO: RichParagraph[] = [
  [
    "Although Jurupa Valley incorporated as a single Riverside County city in 2011, longtime residents know that every neighborhood retains its own distinct topography, housing era, water purveyor, and underground pipe character. Spanning over 43 square miles between the Jurupa Mountains to the north and the Santa Ana River to the south, ZIP codes 92509 and 91752 require plumbers who understand local micro-conditions—not out-of-area call centers reading generic scripts.",
  ],
  [
    "To give homeowners genuinely helpful neighborhood information without publishing thin doorway pages, we maintain dedicated local service guides for our five primary Jurupa Valley markets: ",
    { text: "Mira Loma", href: "/locations/mira-loma-ca" },
    ", ",
    { text: "Rubidoux", href: "/locations/rubidoux-ca" },
    ", ",
    { text: "Pedley", href: "/locations/pedley-ca" },
    ", ",
    { text: "Glen Avon", href: "/locations/glen-avon-ca" },
    ", and ",
    { text: "Jurupa Hills", href: "/locations/jurupa-hills-ca" },
    " (along with surrounding pockets like Sunnyslope, Indian Hills, and Sky Country). Wherever you live in Jurupa Valley, one quick phone call connects you directly to local 24/7 dispatch.",
  ],
];

export const LOCATIONS_HUB_SECTIONS: {
  heading: string;
  image: string;
  imageAlt: string;
  paragraphs: RichParagraph[];
}[] = [
  {
    heading: "How Local Water Districts & Hard Water Affect Every Jurupa Valley District",
    image: "/images/tankless-water-heater.jpg",
    imageAlt: "Technician inspecting tankless water heater impacted by Jurupa Valley hard water",
    paragraphs: [
      [
        "One of the first surprises for new Jurupa Valley homeowners is learning that the city is not served by a single uniform water utility. Western and central neighborhoods—including Mira Loma, Pedley, Glen Avon, and Jurupa Hills—receive water largely from the ",
        { text: AUTHORITY_LINKS.jcsd.label, href: AUTHORITY_LINKS.jcsd.url, external: true },
        ", while eastern communities around Mission Boulevard and Mount Rubidoux are served by the ",
        { text: AUTHORITY_LINKS.rcsd.label, href: AUTHORITY_LINKS.rcsd.url, external: true },
        " and historic mutual water systems near the Santa Ana River.",
      ],
      [
        "Across all of these districts, local groundwater blended with Southern California basin supplies exhibits high mineral hardness. Calcium and magnesium scale gradually narrows hot-water pipe fittings, insulates water heater burners, clogs showerheads, and shortens appliance lifespans. Recognizing how mineral buildup behaves across each district allows our ",
        { text: "water heater repair", href: "/services/water-heater-repair" },
        " and ",
        { text: "whole house repiping", href: "/services/whole-house-repiping" },
        " teams to recommend practical maintenance—such as tank flushing, expansion tank calibration, and scale-resistant PEX-A upgrades—rather than pushing unnecessary replacements.",
      ],
    ],
  },
  {
    heading: "Housing Eras, Soil Profiles & Foundation Types Across 92509 & 91752",
    image: "/images/copper-soldering.jpg",
    imageAlt: "Plumber installing fresh copper lines for diverse Jurupa Valley home foundations",
    paragraphs: [
      [
        "Driving east to west along Limonite Avenue or Mission Boulevard reveals nearly eighty years of Inland Empire residential architecture. In historic Rubidoux and northern Sunnyslope, 1940s–1960s bungalows often sit on raised crawlspaces with original galvanized steel water lines and clay sewer laterals winding beneath mature ficus and eucalyptus trees. Here, root-intruded drains and rust-restricted pressure make camera-verified ",
        { text: "sewer line repair", href: "/services/sewer-line-repair" },
        " and ",
        { text: "drain cleaning", href: "/services/drain-cleaning" },
        " the top calls.",
      ],
      [
        "Move into Pedley, Glen Avon, and Indian Hills, and 1970s–1990s slab-on-grade family tracts dominate. Because copper water manifolds run directly beneath poured concrete foundations resting on shifting alluvial river sand and clay pockets, concealed hot-water pinholes require non-invasive ",
        { text: "electronic leak detection", href: "/services/leak-detection" },
        " and clean overhead reroutes via ",
        { text: "slab leak repair", href: "/services/slab-leak-repair" },
        ".",
      ],
      [
        "Head west into Mira Loma's equestrian neighborhoods along Bain Street and Etiwanda Avenue, and wide half-acre to multi-acre lots introduce 100-foot+ underground yard water mains, outbuilding plumbing branches, and older buried steel gas lines feeding detached shops or pool heaters. Meanwhile, climb north into Jurupa Hills around Country Village Road and Armstrong Road, and hillside static water pressure spikes above 90 PSI make Pressure Reducing Valve (PRV) checks indispensable on every visit.",
      ],
    ],
  },
  {
    heading: "Major Commuter Corridors, Commercial Plazas & Fast Phone Dispatch",
    image: "/images/plumber-van-hero.jpg",
    imageAlt: "Local licensed plumber standing beside service van ready for Jurupa Valley dispatch",
    paragraphs: [
      [
        "Because Jurupa Valley connects directly to State Route 60, Interstate 15, Limonite Avenue, Van Buren Boulevard, and Mission Boulevard, our mobile dispatch routes technicians smoothly across both residential cul-de-sacs and commercial corridors. From logistics distribution centers in Mira Loma and neighborhood restaurants in Glen Avon to busy family kitchens in Pedley and hillside residences in Jurupa Hills, our trucks carry diagnostic cameras, acoustic leak gear, jetting hoses, and common replacement valves.",
      ],
      [
        "Every major repair or replacement—including main sewer lines, water heaters, repipes, and ",
        { text: "gas line repair", href: "/services/gas-line-repair" },
        "—is completed in alignment with local permitting overseen by the ",
        { text: AUTHORITY_LINKS.cityPermits.label, href: AUTHORITY_LINKS.cityPermits.url, external: true },
        " and state licensing verified via the ",
        { text: AUTHORITY_LINKS.cslb.label, href: AUTHORITY_LINKS.cslb.url, external: true },
        ". Remember, we operate strictly as a phone-only plumbing service with zero lead forms: if you have an urgent burst pipe or backup anywhere in Jurupa Valley right now, skip browsing and tap Call Now for ",
        { text: "24/7 emergency plumbing", href: "/services/emergency-plumbing" },
        ".",
      ],
    ],
  },
  {
    heading: "Coverage for Sunnyslope, Indian Hills, Sky Country & Surrounding Pockets",
    image: "/images/stocked-van.jpg",
    imageAlt: "Fully equipped plumbing service van stocked with copper and PEX supplies",
    paragraphs: [
      [
        "Rather than creating dozens of near-duplicate neighborhood doorway pages with swapped street names, we anchor our local architecture around Jurupa Valley's five distinct geographic markets while proudly dispatching across every residential enclave inside ZIP codes 92509 and 91752. That includes Sunnyslope along Mission Boulevard and Riverview Drive, Sky Country and Indian Hills flanking Limonite Avenue, Crestmore Heights on the eastern edge near the Santa Ana River, and Belltown near Rubidoux Boulevard.",
      ],
      [
        "Each of these pockets exhibits specific plumbing patterns that our field technicians anticipate before pulling into your driveway. In Sunnyslope and Belltown, mature residential lots built in the 1950s and 1960s frequently combine older galvanized interior water distribution with original clay sewer laterals that benefit from periodic video camera inspections and targeted ",
        { text: "hydro jetting", href: "/services/hydro-jetting" },
        ". In Indian Hills and Sky Country, hillside-adjacent cul-de-sacs and 1980s two-story slab homes see a combination of high static municipal pressure and aging under-slab hot-water copper runs where timely PRV replacement prevents premature appliance failures.",
      ],
      [
        "Meanwhile, newer infill housing tracts near the Eastvale border and western Mira Loma rely heavily on modern PEX manifolds, high-efficiency tankless water heaters, and recirculation loops. Even brand-new equipment requires annual mineral descaling in Riverside County's hard-water basin to prevent scale lockouts, flow-sensor fault codes, and premature heat-exchanger wear.",
      ],
    ],
  },
  {
    heading: "Homeowner vs. Utility Responsibility: Knowing Where Your Line Begins",
    image: "/images/exterior-drain-clearing.jpg",
    imageAlt: "Technician servicing residential exterior sewer cleanout along property line",
    paragraphs: [
      [
        "During a yard leak or street-side sewer backup, one of the fastest ways to save money and stress is knowing where municipal utility ownership ends and homeowner plumbing responsibility begins in Jurupa Valley. For domestic water supply, your water district—whether ",
        { text: AUTHORITY_LINKS.jcsd.label, href: AUTHORITY_LINKS.jcsd.url, external: true },
        ", ",
        { text: AUTHORITY_LINKS.rcsd.label, href: AUTHORITY_LINKS.rcsd.url, external: true },
        ", or a local mutual water company—maintains the street main and the water meter inside the curb box. Everything on the house side of the meter coupling—the underground main yard pipe, exterior shutoff riser, Pressure Reducing Valve, irrigation tie-ins, and all interior distribution pipes—belongs to the property owner.",
      ],
      [
        "On the wastewater side, private sewer laterals running from the house foundation all the way out to the municipal sewer main connection are likewise maintained by the homeowner. If a blockage sits inside your yard cleanout or beneath the sidewalk apron, calling a local plumber for ",
        { text: "drain cleaning", href: "/services/drain-cleaning" },
        " or camera-guided ",
        { text: "sewer line repair", href: "/services/sewer-line-repair" },
        " resolves the problem far faster than waiting on a utility verification crew. Similarly, for natural gas, SoCalGas maintains the street line and meter assembly while all house piping and underground yard gas runs past the meter outlet require a licensed plumbing contractor for pressure testing and repair.",
      ],
      [
        "Understanding these boundaries also helps you prepare effectively before calling. Knowing whether your street meter box is dry or spinning, locating your main house shutoff valve near the garage or front hose bib, and spotting your exterior sewer cleanout cap lets our phone-only dispatcher triage your situation in seconds. Explore our ",
        { text: "Jurupa Valley plumbing FAQ", href: "/faq" },
        ", read field-tested maintenance advice on our ",
        { text: "local plumbing blog", href: "/blog" },
        ", or view our live service map on the ",
        { text: "Contact & Dispatch page", href: "/contact" },
        ".",
      ],
    ],
  },
  {
    heading: "Planning Preventive Upgrades Across Jurupa Valley's Diverse Neighborhoods",
    image: "/images/plumber-handshake.jpg",
    imageAlt: "Plumber greeting a satisfied Jurupa Valley homeowner in a bright modern kitchen",
    paragraphs: [
      [
        "Smart Jurupa Valley homeowners rarely wait for an ankle-deep hallway flood before evaluating the age of their plumbing infrastructure. Across ZIP codes 92509 and 91752, three modest preventive upgrades consistently deliver the highest return against costly emergency repairs: installing a quarter-turn brass main shutoff valve, calibrating or replacing worn Pressure Reducing Valves (PRVs) before line pressure creeps past 80 PSI, and flushing mineral-heavy water heaters once a year.",
      ],
      [
        "In older ranch neighborhoods across ",
        { text: "Mira Loma", href: "/locations/mira-loma-ca" },
        " and historic streets in ",
        { text: "Rubidoux", href: "/locations/rubidoux-ca" },
        ", scheduling a proactive fiber-optic sewer camera check before buying, selling, or landscaping saves thousands in surprise driveway excavation. In 1970s and 1980s concrete-slab tracts across ",
        { text: "Pedley", href: "/locations/pedley-ca" },
        " and ",
        { text: "Glen Avon", href: "/locations/glen-avon-ca" },
        ", testing hot-water manifold pressure and adding a thermal expansion tank protects buried copper lines against premature under-slab pitting. And on elevated residential streets throughout ",
        { text: "Jurupa Hills", href: "/locations/jurupa-hills-ca" },
        ", pairing a fresh PRV with braided stainless appliance hoses protects two-story ceilings and staircases against overnight pressure spikes.",
      ],
      [
        "No matter which Jurupa Valley district you call home, every technician we dispatch prioritizes clear diagnostics before recommending work, respects your floors and landscaping, and performs permitted replacements in strict compliance with California Plumbing Code. Whether you are addressing a slow commercial kitchen drain along Mission Boulevard, a warm hallway tile in Pedley, or a midnight burst pipe in Mira Loma, our phone-only dispatch connects you straight to local help without waiting on email forms. Browse any of the five local neighborhood guides above—or tap Call Now directly from your mobile phone for immediate 24/7 local plumbing dispatch.",
      ],
    ],
  },
];

export const LOCATIONS_HUB_NEIGHBORHOOD_TABLE = [
  {
    district: "Mira Loma (91752)",
    slug: "/locations/mira-loma-ca",
    housingEra: "1950s–2000s ranch lots, equestrian estates & industrial",
    topIssues: "Long yard water mains, galvanized pipes, commercial drains, yard gas lines",
  },
  {
    district: "Rubidoux (92509)",
    slug: "/locations/rubidoux-ca",
    housingEra: "1940s–1970s bungalows, crawlspaces & Mission Blvd retail",
    topIssues: "Clay sewer tree roots, cast-iron drain scale, galvanized repiping",
  },
  {
    district: "Pedley (92509)",
    slug: "/locations/pedley-ca",
    housingEra: "1960s–1990s slab-on-grade single & two-story family tracts",
    topIssues: "Hot-water copper slab leaks, hard-water tank sediment, kitchen clogs",
  },
  {
    district: "Glen Avon (92509)",
    slug: "/locations/glen-avon-ca",
    housingEra: "Mixed 1950s–1980s residential streets & Mission Blvd commercial",
    topIssues: "Commercial grease hydro jetting, aging sewer laterals, leak detection",
  },
  {
    district: "Jurupa Hills (92509)",
    slug: "/locations/jurupa-hills-ca",
    housingEra: "Elevated hillside & multi-story custom/tract residences",
    topIssues: "High static water pressure (PRVs), upstairs leaks, hillside sewer grade",
  },
];
