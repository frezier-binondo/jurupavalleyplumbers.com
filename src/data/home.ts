import type { RichParagraph } from "@/components/RichText";
import { AUTHORITY_LINKS } from "@/lib/site";

export const HOME_METADATA = {
  title: "Jurupa Valley Plumbers",
  description:
    "Need a reliable plumber in Jurupa Valley, CA? Phone-only 24/7 dispatch for burst pipes, drain cleaning, slab leaks, sewer lines, and water heaters across 92509 and 91752. Call now.",
};

export interface HomeSection {
  id: string;
  eyebrow: string;
  heading: string;
  image: string;
  imageAlt: string;
  paragraphs: RichParagraph[];
}

export const HOME_INTRO_PARAGRAPHS: RichParagraph[] = [
  [
    "Plumbing problems in Jurupa Valley rarely wait for convenient weekday office hours. Whether a copper supply pipe suddenly splits beneath a Pedley concrete slab at midnight, a mature tree root blocks a main sewer lateral near Mission Boulevard in Rubidoux, or a water heater quits before a busy morning in Mira Loma, homeowners need immediate phone access to experienced local technicians—not an automated web form that sits unanswered until tomorrow.",
  ],
  [
    "Jurupa Valley Plumbers is built specifically as a fast, phone-only plumbing dispatch serving every district of Jurupa Valley, California (ZIP codes 92509 and 91752). By eliminating slow email lead queues and connecting callers directly to a local dispatcher, we help you triage active leaks, locate emergency shutoff valves, and get the right licensed specialist moving toward your home or commercial property right away. Whether you need rapid ",
    { text: "24/7 emergency plumbing in Jurupa Valley", href: "/services/emergency-plumbing" },
    ", thorough ",
    { text: "professional drain cleaning", href: "/services/drain-cleaning" },
    ", or non-invasive ",
    { text: "electronic leak detection", href: "/services/leak-detection" },
    ", one phone call puts your repair in motion.",
  ],
];

export const HOME_SECTIONS: HomeSection[] = [
  {
    id: "local-infrastructure",
    eyebrow: "Local Soil, Water & Housing Profile",
    heading: "Why Jurupa Valley Homes Face Unique Plumbing Challenges",
    image: "/images/stocked-van.jpg",
    imageAlt: "Fully stocked Jurupa Valley plumbing service van parked in a residential neighborhood",
    paragraphs: [
      [
        "Incorporated in 2011 from several distinct historic communities along the Santa Ana River corridor, Jurupa Valley has one of the most diverse plumbing footprints in Riverside County. Within a ten-minute drive along Limonite Avenue, Van Buren Boulevard, or Mission Boulevard, technicians encounter 1950s ranch houses on wide equestrian parcels, 1970s and 1980s slab-on-grade tract neighborhoods, hillside custom homes, and modern logistics facilities near the SR-60 and I-15 interchange.",
      ],
      [
        "That variety matters because a plumbing failure in one part of town often stems from a completely different root cause than an identical symptom two miles away. Properties served by the ",
        { text: AUTHORITY_LINKS.jcsd.label, href: AUTHORITY_LINKS.jcsd.url, external: true },
        " and neighboring local water districts receive groundwater blended with imported supplies that carry elevated mineral hardness. Over several years, dissolved calcium and magnesium precipitate inside water heater tanks, clog shower cartridges, restrict tankless heat exchangers, and accelerate internal pinhole corrosion in older copper piping.",
      ],
      [
        "Beneath the surface, Jurupa Valley's mix of sandy Santa Ana River alluvial deposits and expansive clay pockets shifts subtly between dry triple-digit Inland Empire summers and heavy winter rainstorms. That seasonal ground movement stresses rigid underground sewer lines and under-slab copper water manifolds. In neighborhoods like ",
        { text: "Pedley", href: "/locations/pedley-ca" },
        " and ",
        { text: "Glen Avon", href: "/locations/glen-avon-ca" },
        ", minor foundation movement frequently triggers concealed hot-water leaks under concrete floors, making timely ",
        { text: "slab leak repair", href: "/services/slab-leak-repair" },
        " essential before moisture buckles tile or saturates subflooring.",
      ],
      [
        "Meanwhile, elevated residential streets in ",
        { text: "Jurupa Hills", href: "/locations/jurupa-hills-ca" },
        " often experience high municipal static water pressure. Without a properly calibrated pressure reducing valve (PRV) and thermal expansion tank, incoming line pressure exceeding 80 PSI hammers toilet fill valves, stresses washing machine hoses, and pushes aging solder joints past their rated limits.",
      ],
    ],
  },
  {
    id: "diagnostics-first",
    eyebrow: "Precision Over Guesswork",
    heading: "Diagnosing the Root Cause Before Turning a Wrench",
    image: "/images/sewer-camera.jpg",
    imageAlt: "Plumbing technician performing fiber-optic video sewer camera diagnostics",
    paragraphs: [
      [
        "Quick patchwork fixes are the most expensive mistake a property owner can make. Clearing a slow main drain with a light handheld cable might restore flow for two weeks, but if heavy kitchen grease or invasive ficus roots have narrowed a four-inch cast-iron or clay pipe in ",
        { text: "Rubidoux", href: "/locations/rubidoux-ca" },
        ", the blockage will return during the next family laundry cycle. That is why our diagnostic approach focuses on verifying exact line conditions rather than guessing.",
      ],
      [
        "For recurring drain backups, technicians evaluate whether mechanical cabling, high-pressure ",
        { text: "hydro jetting", href: "/services/hydro-jetting" },
        ", or structural ",
        { text: "sewer line repair", href: "/services/sewer-line-repair" },
        " delivers the safest long-term result. High-definition sewer camera inspections reveal pipe material, exact blockage depth, root entry joints, and bellies before any excavation or trenchless rehabilitation is recommended.",
      ],
      [
        "The same diagnostic discipline applies to hidden water loss and declining hot water performance. Before opening drywall or cutting concrete, acoustic listening equipment, thermal imaging, and line-isolation pressure testing pinpoint leaks within inches. For water heaters experiencing lukewarm output, pilot failures, rumbling sediment, or rusted drain valves, we inspect combustion venting, anode wear, thermostat calibration, and fuel supply lines before discussing whether ",
        { text: "water heater repair", href: "/services/water-heater-repair" },
        " or full tank/tankless replacement offers better value.",
      ],
      [
        "California homeowners should also verify licensing and permit compliance on major replacements such as main water lines, sewer replacements, gas piping, and water heaters. Reviewing contractor credentials through the ",
        { text: AUTHORITY_LINKS.cslb.label, href: AUTHORITY_LINKS.cslb.url, external: true },
        " and understanding local inspection requirements protects both property safety and resale documentation.",
      ],
    ],
  },
  {
    id: "whole-home-protection",
    eyebrow: "Long-Term Pipe & Fuel Safety",
    heading: "Repiping, Gas Lines & Aging Estate Systems Across Jurupa Valley",
    image: "/images/copper-soldering.jpg",
    imageAlt: "Licensed technician soldering heavy-wall copper water supply piping",
    paragraphs: [
      [
        "Across older equestrian lots in ",
        { text: "Mira Loma", href: "/locations/mira-loma-ca" },
        " and mid-century tracts near Mission Boulevard, original galvanized steel supply pipes have reached the end of their 40-to-50-year service life. Internal rust tuberculation restricts water volume until turning on a garden hose drops indoor shower pressure to a trickle, while flaky orange sediment stains porcelain sinks and clogs faucet aerators.",
      ],
      [
        "When multiple pinhole leaks appear within a single year or galvanized lines restrict flow throughout the house, repeated spot repairs quickly become poor investments. Planning a structured ",
        { text: "whole house repiping", href: "/services/whole-house-repiping" },
        " project with Type L copper or cross-linked polyethylene (PEX-A) permanently restores clean water volume, eliminates slab-routing vulnerability by moving lines overhead through the attic, and updates every fixture angle stop at once.",
      ],
      [
        "Natural gas infrastructure requires even stricter attention. Seismic vibration, corrosive soil contact on older steel yard lines running to pool heaters or outdoor kitchens, and aging appliance flex connectors can develop slow pressure loss or hazardous leaks. If you ever smell sulfur or rotten eggs, evacuate immediately, avoid electrical switches, contact your gas utility, and arrange licensed ",
        { text: "gas line repair", href: "/services/gas-line-repair" },
        " with full pressure-testing verification before service is restored.",
      ],
      [
        "Homeowners planning fixture upgrades, water-saving toilets, or kitchen and bath remodels can also explore efficiency standards published by the ",
        { text: AUTHORITY_LINKS.epaWaterSense.label, href: AUTHORITY_LINKS.epaWaterSense.url, external: true },
        " to cut monthly Riverside County water bills without sacrificing shower or flush performance.",
      ],
    ],
  },
  {
    id: "phone-only-advantage",
    eyebrow: "Built For Mobile Callers",
    heading: "Why Our Phone-Only Dispatch Solves Plumbing Problems Faster",
    image: "/images/plumber-handshake.jpg",
    imageAlt: "Local Jurupa Valley plumber greeting a homeowner in a bright kitchen",
    paragraphs: [
      [
        "When water is pooling under a kitchen cabinet or backing up into a downstairs tub, filling out a twelve-field web contact form and hoping someone checks an inbox is the last thing you need. Phone-only dispatch strips away unnecessary friction so you get real answers in sixty seconds.",
      ],
      [
        "During your initial call, our dispatch team asks concise diagnostic questions: Where is the water or odor located? Have you been able to close the fixture shutoff or main property water valve? Is the issue affecting one drain or multiple fixtures on the lowest floor? Are you located in Mira Loma, Rubidoux, Pedley, Glen Avon, Jurupa Hills, or a commercial suite near Van Buren Boulevard?",
      ],
      [
        "That two-minute conversation accomplishes two critical things. First, if active water damage is underway, we walk you through immediate containment steps—such as turning off the cold-water inlet atop a leaking water heater or closing a street-side shutoff valve—so damage stops before our truck even turns onto your block. Second, we send a technician stocked with the right diagnostic gear, whether that means a fiber-optic sewer camera, hydro-jetting trailer, acoustic slab leak equipment, or pressure-test manifold.",
      ],
      [
        "Before calling, you can review our ",
        { text: "Jurupa Valley plumbing FAQ", href: "/faq" },
        " for quick answers about service coverage and emergency triage, browse our ",
        { text: "complete service areas directory", href: "/locations" },
        ", or explore local homeowner maintenance tips in our ",
        { text: "Jurupa Valley plumbing blog", href: "/blog" },
        ". Whenever you are ready for immediate help, simply tap Call Now from any page.",
      ],
    ],
  },
];

export const HOME_CALLER_PREP = {
  whenToCall: [
    "Water is actively spraying, pooling under floors, or dripping through ceilings and walls.",
    "Sewage or foul wastewater is backing up into floor drains, tubs, or lowest-level toilets.",
    "You notice warm spots on tile or carpet, hear hissing inside walls, or see the water meter spinning with all taps closed.",
    "You smell natural gas (evacuate first, call your utility emergency line, then call a licensed plumber for pressure testing and repair).",
    "A water heater is leaking from the tank bottom, tripping breakers repeatedly, or producing discolored hot water.",
  ],
  whatToHaveReady: [
    "Your neighborhood and nearest major cross streets in Jurupa Valley (for example, near Limonite Ave, Mission Blvd, or Van Buren Blvd).",
    "Whether the main water shutoff valve or local fixture shutoff has been turned off.",
    "A quick description of which fixtures are affected (one sink vs. the entire home or lowest-floor drains).",
    "Property type and approximate age (single-story slab home, two-story residence, ranch lot, or commercial suite).",
    "Any gate codes, pet access notes, or cleanout/water heater locations (garage, exterior closet, or side yard).",
  ],
};

export const HOME_TRUST_METRICS = [
  { label: "Local Dispatch", value: "24/7", detail: "Direct phone response across 92509 & 91752" },
  { label: "Core Specialties", value: "9 Silos", detail: "Emergency, drains, sewers, slabs, water heaters & gas" },
  { label: "Nearby Markets", value: "5 Districts", detail: "Mira Loma, Rubidoux, Pedley, Glen Avon & Jurupa Hills" },
  { label: "Lead Forms", value: "Zero", detail: "100% phone-first speed when minutes matter" },
];
