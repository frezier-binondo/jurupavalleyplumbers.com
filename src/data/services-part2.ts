import type { ServiceItem } from "@/data/services-types";
import { AUTHORITY_LINKS } from "@/lib/site";

export const SERVICES_PART_2: ServiceItem[] = [
  {
    slug: "leak-detection",
    name: "Leak Detection",
    shortTagline: "Non-invasive acoustic, thermal, and pressure diagnostics to locate hidden water leaks fast.",
    seoTitle: "Leak Detection in Jurupa Valley, CA",
    metaDescription:
      "Find hidden plumbing leaks in Jurupa Valley, CA before they cause costly damage. Non-invasive acoustic and thermal leak detection for walls, ceilings, yards, and slabs. Call now.",
    h1: "Leak Detection in Jurupa Valley, CA",
    heroBadge: "Non-Invasive Pinpointing",
    image: "/images/sewer-camera.jpg",
    imageAlt: "Plumbing specialist using video diagnostic monitor to locate hidden leaks",
    secondaryImage: "/images/emergency-pipe-leak.jpg",
    secondaryImageAlt: "Technician pinpointing and tightening an active leaking copper riser",
    symptoms: [
      "Unexplained water bill spike from JCSD or your local Jurupa Valley water provider",
      "Water meter leak indicator triangle spinning slowly with every indoor faucet and sprinkler off",
      "Damp drywall stains, bubbling paint, warped baseboards, or musty odors inside closets",
      "Faint hissing, dripping, or running-water sounds behind bathroom or kitchen walls at night",
      "Soggy patches of grass, muddy walkways, or pooling water along the front main service path",
    ],
    pricingFactors: [
      "Whether the leak is on an accessible domestic supply branch, hidden inside wall framing, buried in a long yard main, or beneath a concrete slab",
      "Diagnostic methods needed (static pressure isolation, acoustic listening, thermal imaging, or tracer-gas pinpointing)",
      "Property size and piping complexity (standard single-story home versus multi-story estate or ranch lot with outbuildings)",
      "Whether repair is authorized immediately following exact leak confirmation",
    ],
    sections: [
      {
        heading: "Stop Tearing Open Drywall Blindly: Modern Non-Invasive Detection",
        paragraphs: [
          [
            "Hidden water leaks are deceptive because gravity pulls moisture along floor joists, electrical conduits, and concrete aggregate far away from the actual break. Cutting exploratory holes into ceiling drywall or smashing kitchen tile based on a damp spot often misses the real breach by ten feet—leaving homeowners paying twice for unnecessary demolition.",
          ],
          [
            "Our leak detection approach across Jurupa Valley focuses on precision pinpointing first. Whether you own a large ranch parcel in ",
            { text: "Mira Loma", href: "/locations/mira-loma-ca" },
            " with 150 feet of underground main water line or a two-story home in ",
            { text: "Jurupa Hills", href: "/locations/jurupa-hills-ca" },
            " showing a faint ceiling stain below an upstairs shower, our technicians isolate hot, cold, and irrigation zones methodically before touching a saw.",
          ],
        ],
      },
      {
        heading: "How Acoustic, Thermal & Pressure Diagnostics Pinpoint Hidden Leaks",
        paragraphs: [
          [
            "Every diagnostic appointment starts with verifying meter movement and testing static line pressure. Next, isolating the water heater inlet instantly tells us whether the leak sits on the hot-water loop or cold-water supply. Using sensitive electronic acoustic listening amplifiers, technicians tune directly into the high-frequency vibration created by pressurized water escaping a pinhole in copper, galvanized, or PVC piping—even through four inches of dense concrete or compacted soil.",
          ],
          [
            "Infrared thermal imaging complements acoustic listening by mapping hidden moisture plumes behind shower tile, inside stucco exterior walls, and beneath hallway flooring where hot-water lines radiate heat signatures. When an under-slab hot line is confirmed, we walk you smoothly into targeted ",
            { text: "slab leak repair", href: "/services/slab-leak-repair" },
            " options with zero guesswork.",
          ],
        ],
      },
      {
        heading: "Protecting Water Bills & Structure Across Jurupa Valley Neighborhoods",
        paragraphs: [
          [
            "Even a pinhole leak the diameter of a sewing needle under 70 PSI of Riverside County water pressure wastes hundreds of gallons per day—silently inflating utility bills and saturating framing lumber until mold takes hold. According to the ",
            { text: AUTHORITY_LINKS.epaWaterSense.label, href: AUTHORITY_LINKS.epaWaterSense.url, external: true },
            ", household leaks nationwide waste nearly 1 trillion gallons annually, and fixing stealth leaks promptly saves both water resources and thousands in structural remediation.",
          ],
          [
            "In established tracts throughout ",
            { text: "Pedley", href: "/locations/pedley-ca" },
            ", ",
            { text: "Glen Avon", href: "/locations/glen-avon-ca" },
            ", and ",
            { text: "Rubidoux", href: "/locations/rubidoux-ca" },
            ", discovering one pinhole leak often prompts an honest evaluation of overall pipe health. If the rest of your piping is sound, a clean localized repair stops the leak permanently. If multiple aging copper or galvanized runs show widespread corrosion, we discuss proactive ",
            { text: "whole house repiping", href: "/services/whole-house-repiping" },
            " before a second break occurs. If water is actively spraying or damaging ceilings right now, tap Call Now immediately for ",
            { text: "24/7 emergency plumbing", href: "/services/emergency-plumbing" },
            ".",
          ],
          [
            "Once your leak is located, our technician marks the exact surface coordinate, explains whether an accessible wall opening, yard spot repair, or clean overhead bypass offers the lowest total restoration cost, and tests your home's static incoming water pressure. Checking pressure right after leak confirmation ensures a failing Pressure Reducing Valve (PRV) does not immediately stress another solder joint next month.",
          ],
        ],
      },
    ],
    whenToCall: [
      "Your street water meter spins when all indoor taps, ice makers, and yard sprinklers are off.",
      "Your monthly water bill jumps sharply without increased irrigation or household guests.",
      "You spot unexplained ceiling rings, swollen baseboards, damp carpet, or warm flooring.",
      "You hear faint rushing or dripping noises inside walls when the house is completely quiet.",
    ],
    whatToHaveReady: [
      "Whether you checked the street meter box and whether closing the main house valve stopped the meter.",
      "Location of any visible clues (warm floor areas, damp walls, wet yard soil, or constantly running water heater).",
      "Approximate age of the home and known pipe material (copper, galvanized, or PEX) if available.",
      "Access to the garage, water heater, street meter box, and all interior bathrooms.",
    ],
    faqs: [
      {
        question: "Can a silent toilet flapper leak look like a hidden pipe leak on my water bill?",
        answer:
          "Yes—a silently leaking toilet flapper can waste hundreds of gallons a day. Before calling for electronic detection, you can drop food coloring into each toilet tank and wait 15 minutes without flushing; if color appears in the bowl, the flapper is leaking.",
      },
      {
        question: "How accurate is electronic acoustic leak detection through concrete?",
        answer:
          "Modern acoustic listening equipment combined with pressure isolation and thermal mapping routinely pinpoints under-slab and underground yard leaks within inches, preventing unnecessary demolition.",
      },
      {
        question: "What if the leak is between my street meter and the house?",
        answer:
          "If your water meter continues spinning after you close the main shutoff valve attached to the house, the leak is in your underground front-yard main water service line, which our technicians can pinpoint and repair or replace.",
      },
    ],
    relatedServiceSlugs: ["slab-leak-repair", "whole-house-repiping", "emergency-plumbing", "water-heater-repair"],
  },
  {
    slug: "slab-leak-repair",
    name: "Slab Leak Repair",
    shortTagline: "Specialized under-slab diagnostics, direct spot repair, and overhead PEX/copper reroutes.",
    seoTitle: "Slab Leak Detection & Repair in Jurupa Valley, CA",
    metaDescription:
      "Suspect a slab leak in Jurupa Valley, CA? Learn warning signs, non-invasive pinpointing, and overhead reroute vs. spot repair options. Fast phone dispatch—call now.",
    h1: "Slab Leak Repair in Jurupa Valley, CA",
    heroBadge: "Foundation-Safe Solutions",
    image: "/images/bathroom-vanity.jpg",
    imageAlt: "Plumber servicing bathroom sink plumbing to protect finished tile flooring from slab leaks",
    secondaryImage: "/images/copper-soldering.jpg",
    secondaryImageAlt: "Technician brazing overhead copper pipe reroute to bypass slab leak",
    symptoms: [
      "Distinctly warm or hot patches across kitchen, hallway, or bathroom tile and vinyl flooring",
      "Moisture seeping upward through tile grout lines, buckling laminate planks, or damp baseboards",
      "Water heater running continuously even when nobody has used hot water for hours",
      "Faint hissing or water-flow noise audible near manifold walls or downstairs bathroom cabinets",
      "Sudden drop in hot-water pressure paired with an unusually high Riverside County water bill",
    ],
    pricingFactors: [
      "Repair strategy selected: direct concrete slab access and spot repair versus bypassing the failed loop overhead through the attic",
      "Pipe routing complexity—single isolated hot-water leg versus a corroded under-slab manifold feeding multiple rooms",
      "Flooring and drywall finish constraints (protecting irreplaceable custom tile or hardwood favors overhead rerouting)",
      "Whether recurring slab leaks indicate full whole-house repiping provides greater long-term protection",
    ],
    sections: [
      {
        heading: "Why Slab Leaks Are So Common in Jurupa Valley Concrete Foundations",
        paragraphs: [
          [
            "Thousands of single-family homes built across ",
            { text: "Pedley", href: "/locations/pedley-ca" },
            ", ",
            { text: "Glen Avon", href: "/locations/glen-avon-ca" },
            ", and ",
            { text: "Mira Loma", href: "/locations/mira-loma-ca" },
            " sit on poured concrete slabs with soft-temper copper supply lines buried directly in the compacted soil underneath. Over 25 to 45 years, three local forces converge on those buried pipes: aggressive hard-water mineral chemistry, slight expansion and contraction of hot-water copper against abrasive sand and gravel, and seasonal shifting of Santa Ana River basin soils.",
          ],
          [
            "Because hot water accelerates chemical pitting and causes repeated thermal pipe movement, roughly four out of five slab leaks occur on hot-water supply lines. Left leaking underneath a foundation, pressurized water washes away supporting sub-base fines, raises indoor humidity, warps flooring, and can trigger costly slab heaving or settlement.",
          ],
        ],
      },
      {
        heading: "Pinpointing the Exact Under-Slab Manifold & Loop First",
        paragraphs: [
          [
            "Before recommending any concrete cutting or wall opening, our specialist performs non-invasive ",
            { text: "electronic leak detection", href: "/services/leak-detection" },
            ". We isolate the hot-water side at the garage water heater, trace copper manifold loops running between kitchen, hall bath, and primary suite, and pinpoint the breach with acoustic and thermal sensors.",
          ],
          [
            "That step is crucial because Jurupa Valley tract homes commonly tie multiple fixtures together on looped manifolds. Knowing exactly which leg is leaking—and whether the leak sits right next to an interior partition wall or dead-center beneath a custom kitchen island—lets you choose the least invasive repair path.",
          ],
        ],
      },
      {
        heading: "Comparing Direct Slab Access, Overhead Rerouting & Whole-House Repiping",
        paragraphs: [
          [
            "Homeowners generally evaluate three proven repair options once a slab leak is verified:",
          ],
          [
            "1. Overhead Pipe Reroute (Most Popular for Finished Floors): Instead of jackhammering custom porcelain tile or hardwood, technicians cap and abandon the leaking buried copper leg entirely and run a brand-new, insulated PEX-A or Type L copper line cleanly overhead through the attic and down interior wall bays. Your flooring stays completely untouched, and the new line can never suffer soil corrosion again.",
          ],
          [
            "2. Direct Spot Slab Repair: When a leak sits under easily accessed garage concrete or utility flooring on otherwise healthy piping, a small precision opening exposes the pinhole so a code-compliant brazed repair can be tested and re-cemented cleanly. 3. Proactive Whole-House Repipe: If this is your second or third slab leak in a few years, upgrading every supply line via ",
            { text: "whole house repiping", href: "/services/whole-house-repiping" },
            " eliminates future under-slab anxiety permanently.",
          ],
          [
            "Every slab leak repair or reroute follows California Plumbing Code standards overseen by the ",
            { text: AUTHORITY_LINKS.cslb.label, href: AUTHORITY_LINKS.cslb.url, external: true },
            " and water conservation practices supported by the ",
            { text: AUTHORITY_LINKS.epaWaterSense.label, href: AUTHORITY_LINKS.epaWaterSense.url, external: true },
            ". Also remember to inspect your garage tank if it has been running continuously—our ",
            { text: "water heater repair", href: "/services/water-heater-repair" },
            " specialists verify burner and expansion-tank health too. If water is actively flooding interior rooms right now, call immediately for ",
            { text: "emergency plumbing", href: "/services/emergency-plumbing" },
            ".",
          ],
        ],
      },
    ],
    whenToCall: [
      "You feel a distinctly warm strip of floor tile, vinyl, or carpet anywhere in the house.",
      "Water is weeping up through grout joints or baseboards without an obvious faucet leak nearby.",
      "Your water heater cycles constantly and your water bill spiked unexpectedly.",
      "Your water meter keeps spinning with all fixtures off, and stops when you close the water heater cold inlet.",
    ],
    whatToHaveReady: [
      "Whether shutting off the cold-water valve atop your water heater stops the hissing noise or meter movement.",
      "What type of flooring covers the suspected area (tile, hardwood, LVP, carpet, or exposed garage concrete).",
      "Whether your home has accessible attic space above the affected rooms (for clean overhead rerouting).",
      "History of any prior slab or copper pinhole leaks on the property.",
    ],
    faqs: [
      {
        question: "Do you always have to jackhammer my kitchen or hallway floor to fix a slab leak?",
        answer:
          "No. In many single-story Jurupa Valley homes with attic access, rerouting the leaking hot-water line overhead bypasses the broken under-slab pipe completely without breaking a single floor tile.",
      },
      {
        question: "Does homeowners insurance ever help with slab leak access costs?",
        answer:
          "Policy terms vary widely, so check directly with your insurance carrier. Many policies exclude the pipe repair itself due to wear-and-tear, while some cover resulting water damage or 'tear-out and access' costs. Clear diagnostic documentation from a licensed plumber helps you review coverage accurately.",
      },
      {
        question: "If I fix one slab leak, could another happen on the same copper system?",
        answer:
          "It is possible if the underlying cause—such as thin Type M under-slab copper, aggressive water chemistry, or high water pressure—affects the remaining buried loops. Testing your static pressure and installing a PRV helps protect remaining pipes, or a full repipe eliminates buried lines altogether.",
      },
    ],
    relatedServiceSlugs: ["leak-detection", "whole-house-repiping", "water-heater-repair", "emergency-plumbing"],
  },
  {
    slug: "whole-house-repiping",
    name: "Whole House Repiping",
    shortTagline: "Permanent PEX-A and Type L copper repiping to replace corroded galvanized or pinhole-prone pipes.",
    seoTitle: "Whole House Repiping in Jurupa Valley, CA",
    metaDescription:
      "Considering whole-house repiping in Jurupa Valley, CA? Compare PEX-A and Type L copper options, timelines, permits, and signs your home needs new pipes. Call now.",
    h1: "Whole House Repiping in Jurupa Valley, CA",
    heroBadge: "PEX-A & Type L Copper",
    image: "/images/copper-soldering.jpg",
    imageAlt: "Plumber torch-soldering new Type L copper supply lines during whole-house repiping",
    secondaryImage: "/images/stocked-van.jpg",
    secondaryImageAlt: "Service van stocked with copper and PEX-A repiping coils in Jurupa Valley",
    symptoms: [
      "Severe water pressure drops whenever two fixtures run simultaneously (e.g., shower drops when a toilet flushes)",
      "Rust-colored, yellowish, or metallic-tasting water after taps sit unused overnight",
      "Two or more copper pinhole leaks or under-slab leaks within an 18-to-24-month period",
      "Visible crusty white/green corrosion, blistered solder joints, or flaky rust on exposed garage or crawlspace piping",
      "Aging 1950s–1970s galvanized steel water lines still serving an older Jurupa Valley home",
    ],
    pricingFactors: [
      "Total fixture count and number of bathrooms, kitchens, laundry hookups, and exterior hose bibs",
      "Piping material chosen: flexible expansion PEX-A versus heavy-wall Type L copper piping",
      "Single-story attic accessibility versus multi-story wall chases, vaulted ceilings, or exterior stucco routing",
      "City of Jurupa Valley plumbing permit, inspection sign-off, new main shutoff/PRV upgrades, and drywall patching scope",
    ],
    sections: [
      {
        heading: "When Spot Repairs Stop Making Financial Sense",
        paragraphs: [
          [
            "Repairing a single burst joint or isolated copper pinhole is straightforward. Yet across older neighborhoods in ",
            { text: "Rubidoux", href: "/locations/rubidoux-ca" },
            ", ",
            { text: "Mira Loma", href: "/locations/mira-loma-ca" },
            ", and ",
            { text: "Glen Avon", href: "/locations/glen-avon-ca" },
            ", many residences built between the 1950s and early 1980s are reaching the natural lifespan limit of their original water supply system. Galvanized steel pipes quietly rust shut from the inside out until a 3/4-inch main narrows to the width of a drinking straw. Meanwhile, thinning under-slab copper develops recurring pinholes that threaten drywall and flooring again and again.",
          ],
          [
            "If you have already called for ",
            { text: "slab leak repair", href: "/services/slab-leak-repair" },
            " or wall-pipe patches multiple times, investing in structured whole-house repiping stops the cycle permanently—replacing every aging hot and cold distribution line, upgrading every fixture shutoff valve to quarter-turn ball valves, and restoring crisp, full-volume water flow to every faucet.",
          ],
        ],
      },
      {
        heading: "Comparing PEX-A vs. Type L Copper for Jurupa Valley Homes",
        paragraphs: [
          [
            "Homeowners choosing a whole-house repipe in Riverside County typically compare two gold-standard materials, both permitted under California Plumbing Code:",
          ],
          [
            "Cross-Linked Polyethylene (PEX-A): Flexible, corrosion-proof, and immune to Inland Empire hard-water pitting, PEX-A requires dramatically fewer elbow fittings inside wall cavities—lowering leak points and reducing drywall openings. Its smooth interior walls run quieter (no water-hammer rattling) and retain hot-water warmth longer through Jurupa Valley attics.",
          ],
          [
            "Type L Copper: Thick-walled Type L copper offers rigid, time-tested durability, natural antimicrobial properties, and UV resilience for exposed exterior runs. Many Jurupa Valley homeowners opt for a hybrid layout—routing PEX-A cleanly through interior walls and attic spaces while finishing exposed garage risers, water heater connections, and exterior hose bibs in solid Type L copper.",
          ],
        ],
      },
      {
        heading: "What to Expect During a Permitted Repipe Project",
        paragraphs: [
          [
            "A well-planned single-story repipe in ",
            { text: "Pedley", href: "/locations/pedley-ca" },
            " or ",
            { text: "Jurupa Hills", href: "/locations/jurupa-hills-ca" },
            " is far smoother than most homeowners fear. Technicians cover flooring and furniture with clean drop cloths, map minimal strategic access points behind cabinets and closets, pull permits through the ",
            { text: AUTHORITY_LINKS.cityPermits.label, href: AUTHORITY_LINKS.cityPermits.url, external: true },
            ", and coordinate water shutoffs so household water is restored each evening whenever possible.",
          ],
          [
            "Every repipe is pressure-tested to city inspection standards, includes a fresh main ball shutoff valve and calibrated pressure reducing valve (PRV) to protect appliances and ",
            { text: "water heaters", href: "/services/water-heater-repair" },
            ", and verifies contractor compliance with the ",
            { text: AUTHORITY_LINKS.cslb.label, href: AUTHORITY_LINKS.cslb.url, external: true },
            ". Before scheduling a repipe, if you are currently losing water through an unknown breach, start with ",
            { text: "electronic leak detection", href: "/services/leak-detection" },
            " or call our ",
            { text: "emergency plumbing dispatch", href: "/services/emergency-plumbing" },
            " to secure active leaks first.",
          ],
          [
            "Homeowners also appreciate the resale and insurance clarity that comes with documented permitted repiping. Eliminating legacy galvanized steel or pinhole-prone buried copper manifolds removes a major red flag during Southern California buyer inspections, stabilizes hot-and-cold shower mixing across simultaneous bathrooms, and provides clean isolation stub-outs if you ever add a whole-home water softener or filtration loop in your garage.",
          ],
        ],
      },
    ],
    whenToCall: [
      "Shower pressure collapses whenever another faucet, toilet, or yard sprinkler turns on.",
      "Rusty brown or orange water pours out of cold and hot taps first thing in the morning.",
      "You have suffered two or more copper pinhole or under-slab leaks in recent years.",
      "You are remodeling a kitchen or bathroom in an older Jurupa Valley home and want fresh piping behind new tile.",
    ],
    whatToHaveReady: [
      "Number of bathrooms, stories (single-story vs. two-story), and approximate square footage.",
      "Whether your home sits on a concrete slab with attic space or has a raised crawlspace foundation.",
      "Your material preference (PEX-A, Type L copper, or unsure and wanting a comparison).",
      "Whether you also want a new pressure reducing valve (PRV), main shutoff, or water filtration loop stubbed out in the garage.",
    ],
    faqs: [
      {
        question: "How long does a typical whole-house repipe take in Jurupa Valley?",
        answer:
          "Most single-story 2-bath homes take 2 to 3 days for complete piping installation, pressure testing, and city inspection, followed by drywall patching and texture matching. Larger two-story homes generally take 3 to 5 days.",
      },
      {
        question: "Will I have to move out of my house during a repipe?",
        answer:
          "No. Most families stay comfortably at home throughout the project. Water is typically shut off only during active daytime work hours and restored each evening so kitchens and bathrooms remain usable.",
      },
      {
        question: "Does repiping improve low water pressure automatically?",
        answer:
          "If your low pressure is caused by rust-choked galvanized pipes or undersized corroded branch lines, repiping restores dramatic, consistent water volume throughout the house.",
      },
    ],
    relatedServiceSlugs: ["slab-leak-repair", "leak-detection", "water-heater-repair", "emergency-plumbing"],
  },
  {
    slug: "gas-line-repair",
    name: "Gas Line Repair",
    shortTagline: "Licensed natural gas leak diagnostics, pressure testing, red-tag clearance, and pipe replacement.",
    seoTitle: "Gas Line Repair in Jurupa Valley, CA",
    metaDescription:
      "Need licensed gas line repair in Jurupa Valley, CA? Code-compliant gas leak testing, underground yard gas lines, appliance hookups, and red-tag clearance. Call now.",
    h1: "Gas Line Repair in Jurupa Valley, CA",
    heroBadge: "Safety-First Licensed Service",
    image: "/images/tankless-water-heater.jpg",
    imageAlt: "Technician checking gas manifold valves, gauges, and copper connectors on tankless unit",
    secondaryImage: "/images/emergency-pipe-leak.jpg",
    secondaryImageAlt: "Licensed plumber inspecting shutoff valve and heavy pipe connections",
    symptoms: [
      "Distinct sulfur or rotten-egg mercaptan odor indoors, in the garage, or near exterior meters (evacuate first!)",
      "SoCalGas service technician shut off or red-tagged your meter due to a failing house-side pressure test",
      "Hissing sounds near a water heater, furnace, range, BBQ island, or pool heater gas valve",
      "Dead or discolored grass strip directly above an older buried steel gas line running to a detached garage or pool",
      "Upgrading to a high-BTU tankless water heater, commercial stove, or outdoor fire feature requiring larger pipe sizing",
    ],
    pricingFactors: [
      "Scope of diagnostic isolation and full-system static pressure testing required to pinpoint the leak",
      "Pipe location (exposed black iron in garage/attic versus buried polyethylene yard piping to a pool or ADU)",
      "BTU load sizing calculations when adding high-demand appliances such as tankless water heaters or outdoor kitchens",
      "City of Jurupa Valley mechanical/plumbing permit, municipal pressure-gauge inspection, and SoCalGas meter re-light coordination",
    ],
    sections: [
      {
        heading: "Immediate Safety Protocol If You Smell Natural Gas",
        paragraphs: [
          [
            "Natural gas leaks are never a wait-and-see maintenance task. If you detect a sulfur or rotten-egg smell anywhere inside or outside your Jurupa Valley home or commercial building, stop immediately. Do not flip light switches, unplug appliances, operate garage door openers, light matches, or start cars in the driveway. Evacuate everyone—including pets—upwind to a safe distance and follow official safety procedures published by ",
            { text: AUTHORITY_LINKS.socalGas.label, href: AUTHORITY_LINKS.socalGas.url, external: true },
            " by calling the gas utility emergency line or 911 from outside.",
          ],
          [
            "Once SoCalGas isolates the meter and confirms the leak lies on the customer-owned side of the gas system, California requires a licensed plumbing contractor—verified through the ",
            { text: AUTHORITY_LINKS.cslb.label, href: AUTHORITY_LINKS.cslb.url, external: true },
            "—to test, repair, permit, and pass inspection before gas service is restored.",
          ],
        ],
      },
      {
        heading: "Why Underground & Interior Gas Pipes Leak in Jurupa Valley",
        paragraphs: [
          [
            "Across larger lots in ",
            { text: "Mira Loma", href: "/locations/mira-loma-ca" },
            " and older residential streets in ",
            { text: "Rubidoux", href: "/locations/rubidoux-ca" },
            " and ",
            { text: "Glen Avon", href: "/locations/glen-avon-ca" },
            ", decades-old wrapped steel gas pipes buried out to pool heaters, detached workshops, or patio barbecues corrode steadily where soil moisture breaches protective tape. Inside homes in ",
            { text: "Pedley", href: "/locations/pedley-ca" },
            " and ",
            { text: "Jurupa Hills", href: "/locations/jurupa-hills-ca" },
            ", subtle seismic tremors, corroded brass appliance flex connectors, worn shutoff cocks, and improperly sealed threaded unions are frequent sources of slow pressure loss.",
          ],
          [
            "Additionally, homeowners upgrading from a standard 40-gallon tank to a high-efficiency tankless water heater during a ",
            { text: "water heater repair or upgrade", href: "/services/water-heater-repair" },
            " often discover their existing 1/2-inch gas branch cannot supply the 180,000+ BTU demand safely—requiring properly calculated pipe upsizing from the meter manifold.",
          ],
        ],
      },
      {
        heading: "Pressure Testing, Code-Compliant Repairs & Permit Sign-Off",
        paragraphs: [
          [
            "Our licensed gas diagnostics begin by isolating appliances and pressurizing the house piping with air using a calibrated test gauge. If pressure drops, we trace every accessible joint, manifold, and valve using electronic combustible gas detectors and leak-solution testing to locate every breach—not just the loudest one.",
          ],
          [
            "For interior repairs, we install Schedule 40 black iron piping, properly supported CSST with required bonding, and listed quarter-turn sediment-trapped shutoff valves. For buried exterior runs to pools, fire pits, or ADUs, modern yellow corrosion-proof polyethylene (PE) gas pipe with code-compliant risers and tracer wire provides decades of maintenance-free safety. All permitted repairs undergo pressure verification with the ",
            { text: AUTHORITY_LINKS.cityPermits.label, href: AUTHORITY_LINKS.cityPermits.url, external: true },
            " so SoCalGas can restore service smoothly. For related home piping safety, explore our ",
            { text: "electronic leak detection", href: "/services/leak-detection" },
            ", ",
            { text: "whole house repiping", href: "/services/whole-house-repiping" },
            ", and ",
            { text: "24/7 emergency plumbing", href: "/services/emergency-plumbing" },
            " services.",
          ],
        ],
      },
    ],
    whenToCall: [
      "SoCalGas shut off or red-tagged your gas meter due to a house-side gas leak.",
      "You suspect a corroded buried gas line feeding a pool heater, outdoor BBQ, or detached garage.",
      "An appliance shutoff valve is stiff, leaking, or incompatible with a new range, dryer, or water heater.",
      "You are adding a tankless water heater, outdoor kitchen, or fire pit and need licensed BTU load sizing and permitting.",
    ],
    whatToHaveReady: [
      "Whether SoCalGas has already inspected the property and left a notice or red tag at the meter.",
      "List of gas appliances on the property (water heater, furnace, range, dryer, fireplace, pool heater, or BBQ).",
      "Approximate age of the property and whether you have underground yard gas lines.",
      "Clear access to the exterior gas meter, garage mechanical area, and attic if applicable.",
    ],
    faqs: [
      {
        question: "Who do I call first if I smell gas right now—a plumber or SoCalGas?",
        answer:
          "Always evacuate immediately and call SoCalGas or 911 first to make the scene safe. Once the utility shuts off the meter or confirms the leak is on your house line, call a licensed plumber to repair the piping and clear the city inspection.",
      },
      {
        question: "Does gas line repair in Jurupa Valley require a city permit?",
        answer:
          "Yes. Gas piping repairs and replacements that involve shutting off the meter or altering supply lines require a permit and pressure-test sign-off through the City of Jurupa Valley Building & Safety Division before SoCalGas restores gas.",
      },
      {
        question: "Should old galvanized or black iron yard gas lines be patched or replaced?",
        answer:
          "If a buried steel yard gas line has corroded through from soil moisture, patching one spot rarely lasts. Replacing the underground run with modern corrosion-proof yellow PE gas pipe and approved risers is the safest, code-compliant solution.",
      },
    ],
    relatedServiceSlugs: ["emergency-plumbing", "water-heater-repair", "leak-detection", "whole-house-repiping"],
  },
];
