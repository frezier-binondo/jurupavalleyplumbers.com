import type { RichParagraph } from "@/components/RichText";
import { AUTHORITY_LINKS } from "@/lib/site";

export const FAQ_METADATA = {
  title: "Plumbing FAQ in Jurupa Valley, CA | 10 Common Homeowner Questions",
  description:
    "Answers to the 10 most common plumbing questions in Jurupa Valley, CA—emergency shutoffs, slab leaks, hard water, sewer backups, repiping, permits, and how to call for fast local dispatch.",
};

export interface FaqItem {
  question: string;
  answer: string;
  relatedHref: string;
  relatedLabel: string;
}

export const FAQ_INTRO: RichParagraph[] = [
  [
    "Homeowners and facility managers across Jurupa Valley call us with urgent questions every day—ranging from how to stop water pouring out of a failed supply line to whether recurring main-line clogs require ",
    { text: "hydro jetting", href: "/services/hydro-jetting" },
    " or structural ",
    { text: "sewer line repair", href: "/services/sewer-line-repair" },
    ". Because our website is built for fast, phone-only dispatch with zero contact forms, we compiled the ten most practical answers right here so you know when to call immediately and what details to have ready.",
  ],
  [
    "Whether you live on an equestrian lot in ",
    { text: "Mira Loma", href: "/locations/mira-loma-ca" },
    ", a classic mid-century home in ",
    { text: "Rubidoux", href: "/locations/rubidoux-ca" },
    ", or a hillside property in ",
    { text: "Jurupa Hills", href: "/locations/jurupa-hills-ca" },
    ", every plumbing repair should follow California plumbing codes overseen by the ",
    { text: AUTHORITY_LINKS.cityPermits.label, href: AUTHORITY_LINKS.cityPermits.url, external: true },
    ". If your issue involves active water damage, gas odors, or sewage backups, do not wait—tap Call Now to speak directly with dispatch.",
  ],
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "1. What should I do first if a pipe bursts or water is flooding my Jurupa Valley home?",
    answer:
      "Immediately shut off the water supply. If the leak is isolated to a toilet, sink, or washing machine, turn the local angle-stop valve clockwise. If water is spraying from a main pipe, ceiling, or slab, shut off the main house water valve—usually located on the front hose bib riser, inside the garage wall, or at the street-side meter box—then switch off electricity to any wet rooms and tap Call Now for 24/7 emergency dispatch.",
    relatedHref: "/services/emergency-plumbing",
    relatedLabel: "Explore Emergency Plumbing in Jurupa Valley",
  },
  {
    question: "2. Why do slab leaks happen so frequently in Pedley, Glen Avon, and older Jurupa Valley tracts?",
    answer:
      "Many Jurupa Valley homes built between the 1960s and 1990s have hot and cold copper water lines routed directly underneath the concrete slab foundation. Over decades, Inland Empire hard water chemistry, abrasive sandy-clay soil movement along the Santa Ana River basin, and high static water pressure cause friction and internal pitting in hot-water copper lines. Early warning signs include warm floor tiles, unexplained water bill spikes, mildew odors, or the sound of water running when every fixture is off.",
    relatedHref: "/services/slab-leak-repair",
    relatedLabel: "Learn About Slab Leak Repair Options",
  },
  {
    question: "3. How can I tell if my clog is just one sink or a main sewer line blockage?",
    answer:
      "A single slow sink or tub typically points to a localized branch trap or vent blockage. However, if flushing a toilet makes water gurgle up into a nearby shower pan, or if multiple drains on the lowest level back up simultaneously when the washing machine drains, the obstruction is almost certainly inside your main sewer lateral. Stop running water immediately and call for camera diagnostics and main-line clearing before wastewater overflows indoors.",
    relatedHref: "/services/drain-cleaning",
    relatedLabel: "Read About Professional Drain Cleaning",
  },
  {
    question: "4. When is hydro jetting better than standard mechanical drain snaking?",
    answer:
      "A mechanical drain cable punches a temporary opening through soft clogs and minor roots, which works well for simple toilet or sink obstructions. High-pressure hydro jetting uses calibrated water jets (up to 4,000 PSI) to scour away years of solidified kitchen grease, soap scale, mineral buildup, and dense hair/root mats across the full inner diameter of the pipe. After a video camera confirms pipe structural integrity, hydro jetting keeps recurring main lines clear far longer than snaking alone.",
    relatedHref: "/services/hydro-jetting",
    relatedLabel: "Compare Hydro Jetting Services",
  },
  {
    question: "5. How does Jurupa Valley's hard water affect my water heater and home fixtures?",
    answer:
      "Local groundwater in Riverside County carries high dissolved calcium and magnesium levels. Inside traditional tank water heaters, those minerals bake into a thick layer of crusty sediment at the bottom of the tank, causing loud popping noises, sluggish recovery, overheated elements, and premature tank corrosion. In tankless units, mineral scale coats the heat exchanger and triggers flow or ignition fault codes. Annual flushing or descaling significantly extends equipment life.",
    relatedHref: "/services/water-heater-repair",
    relatedLabel: "View Water Heater Repair & Diagnostics",
  },
  {
    question: "6. Should I repair a leaking pipe or invest in whole-house repiping?",
    answer:
      "A single isolated leak on otherwise sound copper or PEX piping is normally resolved with a targeted repair or reroute. However, if your Jurupa Valley property still has 40-year-old galvanized steel pipes with rust-tinted water and weak flow, or if you have suffered two or more copper pinhole or slab leaks within 18 months, whole-house repiping with Type L copper or PEX-A prevents recurring water damage and restores consistent pressure to every room.",
    relatedHref: "/services/whole-house-repiping",
    relatedLabel: "Review Whole House Repiping Considerations",
  },
  {
    question: "7. What should I do if I smell gas inside or outside my property?",
    answer:
      "Never ignore a sulfur or rotten-egg odor. Do not flip light switches, unplug appliances, light matches, or start vehicles near the smell. Leave the building immediately with all family members and pets, move well upwind, and call SoCalGas or 911 from outside. Once the utility makes the scene safe or red-tags a leaking house line, call a licensed plumber to perform an isolated pressure test, repair or replace the damaged gas pipe, and pass city inspection so gas service can be restored safely.",
    relatedHref: "/services/gas-line-repair",
    relatedLabel: "Read Gas Line Repair Safety Protocols",
  },
  {
    question: "8. Do plumbing replacements in Jurupa Valley require city permits or inspections?",
    answer:
      "Yes. Routine repairs like clearing drains, rebuilding a toilet fill valve, or replacing a faucet cartridge do not require permits. However, water heater replacements, whole-house repipes, main sewer line replacements, and new or repaired gas piping typically require permits and inspections through the City of Jurupa Valley Building & Safety Division to verify seismic strapping, venting, pressure testing, and California Plumbing Code compliance.",
    relatedHref: "/services/leak-detection",
    relatedLabel: "See Diagnostic & Code-Compliant Services",
  },
  {
    question: "9. Why is this a phone-only website with no online contact form?",
    answer:
      "Plumbing issues escalate rapidly—a small drip under a sink or a slow sewer line can turn into thousands of dollars in flooring damage while you wait for an email reply. Speaking directly by phone allows our dispatcher to triage safety risks in real time, confirm exact neighborhood access across Jurupa Valley, guide you to shut off valves if needed, and match the right truck and equipment to your call immediately.",
    relatedHref: "/contact",
    relatedLabel: "Visit Our Phone-Only Dispatch & Map Page",
  },
  {
    question: "10. What information should I have ready before I tap Call Now?",
    answer:
      "Have four simple details handy: (1) your Jurupa Valley neighborhood and nearest cross streets, (2) the exact symptom you are seeing or hearing and whether one or multiple fixtures are affected, (3) whether you have located and turned off the water shutoff valve, and (4) any property access notes such as side gates, pets, HOA parking rules, or where your water heater and sewer cleanout are located.",
    relatedHref: "/locations",
    relatedLabel: "Check All Jurupa Valley Service Areas",
  },
];
