import type { RichParagraph } from "@/components/RichText";
import { AUTHORITY_LINKS } from "@/lib/site";

export const BLOG_HUB_METADATA = {
  title: "Jurupa Valley Plumbing Blog | Local Tips, Guides & Diagnostics",
  description:
    "Practical plumbing guides written for Jurupa Valley, CA homeowners—slab leak warning signs, hard water maintenance, hydro jetting vs. snaking, and emergency shutoff readiness.",
};

export interface BlogSection {
  heading: string;
  paragraphs: RichParagraph[];
}

export interface BlogPost {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  category: string;
  readTime: string;
  publishedDate: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  sections: BlogSection[];
  takeaways: string[];
}

export const BLOG_HUB_EDITORIAL: RichParagraph[] = [
  [
    "Understanding how your home's plumbing system responds to Inland Empire water chemistry, seasonal soil shifts, and aging pipe materials saves thousands of dollars in preventable water damage. Our Jurupa Valley Plumbing Blog translates field experience from thousands of local service calls into clear, scannable homeowner guides without confusing technical jargon.",
  ],
  [
    "Unlike generic national home-improvement articles, every guide below is written specifically for homes and commercial properties in ZIP codes 92509 and 91752. Whether you are tracking down a mysterious water bill spike in ",
    { text: "Pedley", href: "/locations/pedley-ca" },
    ", deciding between snaking and ",
    { text: "hydro jetting", href: "/services/hydro-jetting" },
    " for a root-prone sewer lateral in ",
    { text: "Rubidoux", href: "/locations/rubidoux-ca" },
    ", or checking mineral buildup inside a garage tank before calling for ",
    { text: "water heater repair", href: "/services/water-heater-repair" },
    ", these practical checklists show you what symptoms mean, when a licensed plumber is required, and what details speed up phone dispatch.",
  ],
  [
    "Many local plumbing problems start quietly: a slightly sluggish kitchen sink, a warm strip of hallway tile, a faint knocking noise inside wall framing, or white chalky crust collecting around showerheads. Left unaddressed, those minor clues often escalate into ruptured supply lines or under-slab leaks that require ",
    { text: "electronic leak detection", href: "/services/leak-detection" },
    " or urgent ",
    { text: "24/7 emergency plumbing", href: "/services/emergency-plumbing" },
    ". For water conservation benchmarks and fixture efficiency guidelines, homeowners can also reference the ",
    { text: AUTHORITY_LINKS.epaWaterSense.label, href: AUTHORITY_LINKS.epaWaterSense.url, external: true },
    ".",
  ],
  [
    "Remember that this is a phone-only plumbing resource: if you are reading a guide while water is actively leaking or drains are backing up, skip the reading and tap Call Now to speak directly with local Jurupa Valley dispatch.",
  ],
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "slab-leak-warning-signs-jurupa-valley",
    title: "7 Early Slab Leak Warning Signs in Jurupa Valley Homes (And What to Check Before Calling)",
    seoTitle: "Slab Leak Warning Signs in Jurupa Valley, CA | Plumbing Blog",
    metaDescription:
      "Spot hidden under-slab water leaks early in Jurupa Valley, CA. Learn the 7 warning signs, simple meter checks, and when to call for non-invasive leak detection.",
    category: "Leak Detection",
    readTime: "6 min read",
    publishedDate: "2026-11-18",
    image: "/images/sewer-camera.jpg",
    imageAlt: "Plumber inspecting floor drain and under-slab piping with video diagnostic monitor",
    excerpt:
      "Most Jurupa Valley tract homes sit directly on poured concrete slabs with copper water lines buried underneath. Here is how to catch a pinhole leak before it ruins flooring or destabilizes your foundation.",
    sections: [
      {
        heading: "Why Concrete Slab Foundations Hide Leaks for Weeks",
        paragraphs: [
          [
            "Across Pedley, Glen Avon, and established neighborhoods off Limonite Avenue and Van Buren Boulevard, slab-on-grade construction is the standard residential foundation. Because hot and cold copper distribution lines were laid in trenches beneath the concrete during original construction, a microscopic pinhole leak does not immediately drip from a ceiling where you can see it. Instead, pressurized water saturates the sandy-clay soil beneath your home until hydrostatic pressure finally forces moisture upward through hairline concrete cracks or mortar joints.",
          ],
          [
            "By the time water appears along a hallway baseboard or darkens grout lines, thousands of gallons may have already passed through your meter. Recognizing the early warning signs allows you to schedule non-invasive ",
            { text: "leak detection in Jurupa Valley", href: "/services/leak-detection" },
            " before cabinet toe-kicks swell or hardwood planks cup.",
          ],
        ],
      },
      {
        heading: "The 7 Warning Signs Local Homeowners Catch First",
        paragraphs: [
          [
            "1. Unexplained spikes on your monthly water bill: If your household routines and landscape irrigation timers have not changed, yet your usage jumps by 20 percent or more, concealed continuous water loss is the prime suspect. 2. Warm or hot spots on tile, vinyl, or carpet: Roughly 80 percent of slab leaks occur on the hot-water side because elevated temperatures accelerate copper expansion, contraction, and internal erosion. Walking barefoot across your kitchen or hallway often reveals a distinctly warm patch.",
          ],
          [
            "3. The sound of running water when every tap is closed: Late at night when Jurupa Valley neighborhoods quiet down, listen near bathroom walls or the water heater manifold for a faint continuous hiss. 4. Your water heater runs constantly: A steady hot-water leak forces cold water into the tank around the clock, driving up gas or electric bills and shortening equipment life—often mistaken for a ",
            { text: "water heater repair", href: "/services/water-heater-repair" },
            " problem when the real culprit is beneath the slab.",
          ],
          [
            "5. Damp carpet edges, lifted laminate seams, or persistent musty smells in closets without exterior windows. 6. Sudden drops in shower water pressure when no other fixture is open. 7. Hairline foundation cracking accompanied by wet soil along the exterior perimeter stem wall during dry Inland Empire weather.",
          ],
        ],
      },
      {
        heading: "A 5-Minute Water Meter Test Before You Call",
        paragraphs: [
          [
            "Before calling a plumber, you can confirm hidden water movement safely in five minutes. Shut off every indoor faucet, verify that ice makers and washing machines are idle, and pause automatic sprinkler timers. Walk out to your street-side water meter box—managed by ",
            { text: AUTHORITY_LINKS.jcsd.label, href: AUTHORITY_LINKS.jcsd.url, external: true },
            " or your local Jurupa Valley water purveyor—lift the lid carefully (watch for spiders), and examine the small triangular or star-shaped low-flow leak indicator dial.",
          ],
          [
            "If that tiny triangle rotates while every fixture in the house is off, water is actively escaping somewhere past the meter. Next, shut off the main house valve (usually near the front hose bib or garage). If the meter stops spinning, the leak is inside the home or beneath the slab. If the meter keeps spinning with the house valve closed, the break lies in the underground main service line between the street and the structure.",
          ],
        ],
      },
      {
        heading: "Repair Options: Spot Repair, Overhead Reroute, or Full Repipe",
        paragraphs: [
          [
            "Once acoustic sensors and thermal cameras pinpoint the exact breach, homeowners in ",
            { text: "Pedley", href: "/locations/pedley-ca" },
            " and ",
            { text: "Glen Avon", href: "/locations/glen-avon-ca" },
            " usually evaluate three options for ",
            { text: "slab leak repair", href: "/services/slab-leak-repair" },
            ": direct slab access and spot repair, bypassing the failed line entirely with an overhead attic reroute, or upgrading aging copper lines via ",
            { text: "whole house repiping", href: "/services/whole-house-repiping" },
            " if multiple leaks have already occurred. Having your meter test result and flooring type ready when you tap Call Now helps our dispatcher send the right leak-detection specialist immediately.",
          ],
        ],
      },
    ],
    takeaways: [
      "Check your street-side meter's low-flow leak triangle with all indoor fixtures and sprinklers turned off.",
      "Warm spots on floors and a water heater running nonstop strongly point to a hot-water under-slab leak.",
      "Isolating the main house shutoff valve immediately tells technicians whether the leak is under the slab or in the front yard main.",
      "Call for electronic detection before cutting concrete so repairs stay minimal and accurate.",
    ],
  },
  {
    slug: "jurupa-valley-hard-water-water-heaters",
    title: "How Hard Water Along the Santa Ana River Shortens Water Heater Lifespan",
    seoTitle: "Jurupa Valley Hard Water & Water Heater Care | Plumbing Blog",
    metaDescription:
      "Hard water minerals rapidly build sediment inside Jurupa Valley water heaters. Learn how scale causes rumbling tanks, lukewarm showers, and when to call for service.",
    category: "Water Heaters",
    readTime: "5 min read",
    publishedDate: "2026-10-29",
    image: "/images/tankless-water-heater.jpg",
    imageAlt: "Plumbing technician inspecting wall-mounted tankless water heater for hard water scale",
    excerpt:
      "Hearing popping or rumbling noises from your garage water heater? Inland Empire mineral scale may be insulating the burner and overheating your tank bottom.",
    sections: [
      {
        heading: "What Makes Jurupa Valley Water So Hard on Heating Equipment",
        paragraphs: [
          [
            "Across Jurupa Valley—from large family residences in ",
            { text: "Mira Loma", href: "/locations/mira-loma-ca" },
            " to hillside homes in ",
            { text: "Jurupa Hills", href: "/locations/jurupa-hills-ca" },
            "—municipal water contains naturally occurring calcium and magnesium picked up as groundwater filters through Southern California mineral basins. While safe to drink, hard water changes behavior the moment it is heated above 120°F.",
          ],
          [
            "Heat forces dissolved minerals out of suspension. Inside a 40- or 50-gallon storage tank, calcium crystals settle onto the steel floor right above the gas burner or lower electric heating element. Over two to three years without maintenance, that mineral blanket hardens into inches of rock-like scale.",
          ],
        ],
      },
      {
        heading: "Symptoms That Mineral Scale Is Damaging Your System",
        paragraphs: [
          [
            "The first unmistakable sign is sound: popping, crackling, or low rumbling noises when the burner ignites. That sound occurs when water trapped underneath hardened sediment flashes into tiny steam bubbles and bursts upward through the crust. Because the burner must push heat through an insulating layer of rock before warming your water, efficiency plunges and the steel tank bottom overheats, cracking the protective glass lining.",
          ],
          [
            "Tankless water heaters face a different scale threat. Their narrow copper or stainless heat-exchanger channels quickly collect chalky deposits, restricting water flow, triggering erratic hot-cold sandwiches in the shower, and displaying ignition or overheat error codes. According to the ",
            { text: AUTHORITY_LINKS.doeWaterHeating.label, href: AUTHORITY_LINKS.doeWaterHeating.url, external: true },
            ", water heating accounts for roughly 18 percent of a home's energy bill, meaning neglected scale hits your utility statement every single month.",
          ],
        ],
      },
      {
        heading: "When Maintenance Helps vs. When Professional Repair Is Necessary",
        paragraphs: [
          [
            "If your tank water heater is under eight years old and still dry around the base, annual sediment flushing, anode rod inspection, and verifying your thermal expansion tank pressure can add years to its service life. Likewise, tankless systems in hard-water areas benefit from yearly descaling flushes through isolation service valves.",
          ],
          [
            "However, call immediately for professional ",
            { text: "water heater repair", href: "/services/water-heater-repair" },
            " if you notice rust-colored hot water, puddles inside the metal drain pan, a leaking temperature-and-pressure (T&P) relief valve, soot near the draft hood, or a pilot light that refuses to stay lit. If the tank shell itself has corroded through, shut off the cold inlet valve and call our ",
            { text: "emergency plumbing dispatch", href: "/services/emergency-plumbing" },
            " before the bottom gives way completely. Checking your incoming water pressure also protects both your water heater and your home's ",
            { text: "copper or PEX piping", href: "/services/whole-house-repiping" },
            ".",
          ],
          [
            "Before you tap Call Now, glance at three simple details on your garage or closet unit: confirm whether it runs on natural gas or electricity, note the gallon capacity or tankless brand printed on the front data plate, and check whether the drain pan is dry or holding standing water. If the tank is actively leaking, close the cold-water shutoff lever mounted on the right-hand pipe directly above the heater and switch the gas control knob to Off (or flip the dedicated electric breaker). Sharing those three facts during your quick phone call lets our dispatcher send the right replacement parts—such as thermal expansion tanks, sediment traps, thermocouples, or anode rods—on the very first trip across Jurupa Valley.",
          ],
        ],
      },
    ],
    takeaways: [
      "Popping or rumbling sounds mean trapped water is boiling underneath hardened calcium sediment.",
      "Check the manufacturer date on your tank rating label—tanks over 10–12 years old with base moisture usually need replacement, not patching.",
      "Tankless units in Jurupa Valley require periodic descaling flushes to prevent heat-exchanger lockouts.",
      "Before calling, check whether your unit is gas or electric, its gallon capacity, and whether water is actively pooling in the pan.",
    ],
  },
  {
    slug: "drain-snaking-vs-hydro-jetting-jurupa-valley",
    title: "Drain Snaking vs. Hydro Jetting: Choosing the Right Sewer Clearing Method",
    seoTitle: "Drain Snaking vs. Hydro Jetting in Jurupa Valley, CA | Blog",
    metaDescription:
      "Tired of clearing the same clogged drain every few months? Compare mechanical drain snaking vs. high-pressure hydro jetting for Jurupa Valley sewer lines.",
    category: "Drains & Sewers",
    readTime: "6 min read",
    publishedDate: "2026-10-12",
    image: "/images/exterior-drain-clearing.jpg",
    imageAlt: "Technician clearing residential exterior sewer cleanout with heavy-duty drain machine",
    excerpt:
      "Not every clogged pipe needs the same tool. Learn when a traditional cable auger solves the issue cleanly and when full-wall hydro jetting prevents repeat sewer backups.",
    sections: [
      {
        heading: "Why Recurring Clogs Come Back After a Basic Cable Clearing",
        paragraphs: [
          [
            "Every week we speak with Jurupa Valley homeowners who paid for a quick cable clearing just sixty days earlier, only to hear their shower drain gurgling again. Standard mechanical drain snaking is a proven, safe tool—but understanding what a metal auger actually does explains why some clogs keep returning.",
          ],
          [
            "When a flexible cable spins down a kitchen branch line or main sewer pipe packed with years of cooking grease, soap scum, and hair, the cutter head bores a narrow tunnel through the middle of the soft sludge. Water immediately drains again, making the problem look solved. Yet thick grease collars remain clung to the pipe walls, rapidly catching new food particles and tissue until flow stalls all over again.",
          ],
        ],
      },
      {
        heading: "How High-Pressure Hydro Jetting Restores Full Pipe Diameter",
        paragraphs: [
          [
            "Unlike mechanical cabling, ",
            { text: "hydro jetting in Jurupa Valley", href: "/services/hydro-jetting" },
            " feeds a specialized flexible hose with a self-propelling multi-directional nozzle through your cleanout. Forward jets slice through dense blockages while rear-facing high-pressure streams scrub 360 degrees of the inner pipe wall, flushing emulsified grease, mineral scale, and fine root hair completely out to the municipal sewer main.",
          ],
          [
            "For commercial kitchens along Mission Boulevard and established family homes in ",
            { text: "Rubidoux", href: "/locations/rubidoux-ca" },
            " and ",
            { text: "Glen Avon", href: "/locations/glen-avon-ca" },
            " surrounded by mature eucalyptus, pepper, and ficus trees, pairing a video camera inspection with calibrated jetting is often the difference between calling a plumber every quarter and enjoying trouble-free flow for years.",
          ],
        ],
      },
      {
        heading: "When You Should NOT Jet Without a Camera Inspection First",
        paragraphs: [
          [
            "High-pressure water is powerful, which means responsible plumbers never jet blindly into an unknown, fragile sewer line. Older mid-century Jurupa Valley homes sometimes have deteriorated cast-iron pipes with bottom channel rot or severely offset vitrified clay joints. Running aggressive water pressure through a collapsed pipe can worsen structural damage.",
          ],
          [
            "That is why we recommend combining ",
            { text: "professional drain cleaning", href: "/services/drain-cleaning" },
            " with fiber-optic camera diagnostics whenever a main line backs up more than once a year. If the camera shows intact pipe walls coated in heavy grease or early roots, hydro jetting cleans it like new. If the camera reveals crushed sections or major offsets, we explain targeted ",
            { text: "sewer line repair", href: "/services/sewer-line-repair" },
            " options clearly. Homeowners can also review municipal sewer responsibility boundaries on the ",
            { text: AUTHORITY_LINKS.cityHome.label, href: AUTHORITY_LINKS.cityHome.url, external: true },
            ".",
          ],
          [
            "To help our dispatcher send the right drain or jetting truck on the very first visit to your Jurupa Valley home or commercial kitchen, take sixty seconds to note three practical facts before tapping Call Now: identify whether a single fixture or multiple lowest-level drains are affected, check whether you have a visible three- or four-inch cleanout cap along your front foundation or side yard, and let us know if any liquid chemical drain cleaners were poured into the sink earlier. Those details protect safety on site and ensure your line is cleared completely without unnecessary repeat visits.",
          ],
        ],
      },
    ],
    takeaways: [
      "Mechanical snaking is ideal for isolated single-fixture clogs like hair in a tub trap or a toy lodged in a toilet.",
      "Hydro jetting excels at scouring heavy kitchen grease, soap scale, and recurring main-line root regrowth.",
      "Always ask for a sewer camera verification on older Jurupa Valley cast-iron or clay pipes before high-pressure jetting.",
      "Locate your exterior sewer cleanout cap before calling—it saves diagnostic time on site.",
    ],
  },
  {
    slug: "prepare-for-emergency-plumber-call-jurupa-valley",
    title: "What to Turn Off and Have Ready Before Calling an Emergency Plumber in Jurupa Valley",
    seoTitle: "Emergency Plumber Checklist for Jurupa Valley, CA Homeowners",
    metaDescription:
      "Fast 5-step action plan for Jurupa Valley plumbing emergencies: locate shutoff valves, stop active damage, protect safety, and know what to share when you call.",
    category: "Emergency Readiness",
    readTime: "5 min read",
    publishedDate: "2026-09-25",
    image: "/images/emergency-pipe-leak.jpg",
    imageAlt: "Licensed emergency plumber tightening a leaking copper pipe and shutoff valve",
    excerpt:
      "The first five minutes of a burst pipe or sewer backup determine whether you face a simple repair or extensive drywall and flooring restoration. Use this quick homeowner triage guide.",
    sections: [
      {
        heading: "Step 1: Know Your Three Critical Shutoff Points Before Trouble Strikes",
        paragraphs: [
          [
            "Every adult living in a Jurupa Valley home should know three shutoff locations before an emergency ever occurs. First are local fixture angle stops: small oval or quarter-turn valves tucked under sinks and behind toilets. Second is your main house water shutoff valve—typically positioned on the front exterior hose-bib riser, inside the garage near the water heater, or along the side yard facing the street.",
          ],
          [
            "Third is the cold-water isolation valve directly above your water heater, paired with the gas shutoff cock or dedicated electric breaker. If an older gate valve feels stiff or corroded—common on 1970s properties in ",
            { text: "Mira Loma", href: "/locations/mira-loma-ca" },
            " and ",
            { text: "Pedley", href: "/locations/pedley-ca" },
            "—do not force it with a wrench until it snaps. Instead, use a curb meter key at the street box if safe, and call immediately for ",
            { text: "emergency plumbing service", href: "/services/emergency-plumbing" },
            ".",
          ],
        ],
      },
      {
        heading: "Step 2: Separate Water Emergencies From Gas Safety Emergencies",
        paragraphs: [
          [
            "Water emergencies require rapid shutoff, towel/bucket containment, and moving electronics or area rugs off damp floors. Natural gas odors require the opposite instinct: stop investigating, do not operate light switches or garage doors, exit the property immediately, and follow emergency steps published by ",
            { text: AUTHORITY_LINKS.socalGas.label, href: AUTHORITY_LINKS.socalGas.url, external: true },
            ". Once utility crews clear immediate hazards, licensed ",
            { text: "gas line repair", href: "/services/gas-line-repair" },
            " restores safe fuel delivery.",
          ],
        ],
      },
      {
        heading: "Step 3: Four Details That Accelerate Phone Dispatch",
        paragraphs: [
          [
            "Because Jurupa Valley Plumbers operates as a direct phone-only dispatch service, sharing four clear facts during your call ensures the right equipment arrives on the very first visit: (1) Whether water or sewage is currently stopped or actively flowing, (2) Your exact neighborhood and major cross streets—such as Limonite Ave, Mission Blvd, Clay St, or Etiwanda Ave, (3) Whether a single room or the entire lower floor is affected, and (4) Clear access to your garage, side gate, or crawlspace.",
          ],
          [
            "If you suspect a concealed leak under concrete or behind tiled shower walls, review our ",
            { text: "leak detection", href: "/services/leak-detection" },
            " and ",
            { text: "slab leak repair", href: "/services/slab-leak-repair" },
            " guides, or visit our ",
            { text: "Jurupa Valley plumbing FAQ", href: "/faq" },
            " for quick answers. When minutes count, tap Call Now immediately.",
          ],
          [
            "Once water flow has been shut off and electrical hazards are cleared, protect your floors and personal belongings while waiting for our local technician: place shallow baking pans or buckets under active ceiling drips, move wooden furniture legs onto foil or plastic blocks so finishes do not wick moisture, snap two quick smartphone photos of the active symptom if you expect to consult your homeowners insurance carrier later, and clear a clean pathway to your garage water heater or side-yard cleanout. Calm, prepared steps during the first ten minutes routinely prevent minor pipe breaks in Jurupa Valley from turning into week-long drywall and flooring teardowns.",
          ],
        ],
      },
    ],
    takeaways: [
      "Tag your main water shutoff valve with bright ribbon today so anyone in the household can find it in seconds.",
      "Never drain standing water with electrical outlets or power strips nearby—turn off the affected breaker first.",
      "For sewer backups, immediately stop all flushing, dishwashers, and laundry cycles throughout the house.",
      "Have your neighborhood, shutoff status, and affected fixtures ready when tapping Call Now.",
    ],
  },
];
