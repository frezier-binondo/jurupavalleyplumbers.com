export const SITE_CONFIG = {
  brandName: "Jurupa Valley Plumbers",
  domain: "https://jurupavalleyplumbers.com",
  phoneHref: "tel:+17262689261",
  ctaLabel: "Call Now",
  city: "Jurupa Valley",
  state: "CA",
  cityState: "Jurupa Valley, CA",
  county: "Riverside County",
  zipCodes: ["92509", "91752"],
  hours: "Open 24 Hours / 7 Days a Week",
  mapShareUrl: "https://maps.app.goo.gl/5fiVKfM2zjtv4mqv6",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=Jurupa+Valley,+CA+92509&t=&z=12&ie=UTF8&iwloc=&output=embed",
  coordinates: {
    lat: 33.9942737,
    lng: -117.4971606,
  },
} as const;

export const AUTHORITY_LINKS = {
  cslb: {
    label: "California Contractors State License Board (CSLB)",
    url: "https://www.cslb.ca.gov/",
  },
  cityPermits: {
    label: "City of Jurupa Valley Building & Safety Division",
    url: "https://www.jurupavalley.org/160/Building-Safety",
  },
  cityHome: {
    label: "City of Jurupa Valley Official Portal",
    url: "https://www.jurupavalley.org/",
  },
  epaWaterSense: {
    label: "U.S. EPA WaterSense Program",
    url: "https://www.epa.gov/watersense",
  },
  doeWaterHeating: {
    label: "U.S. Department of Energy Water Heating Guide",
    url: "https://www.energy.gov/energysaver/water-heating",
  },
  jcsd: {
    label: "Jurupa Community Services District (JCSD)",
    url: "https://www.jcsd.us/",
  },
  rcsd: {
    label: "Rubidoux Community Services District (RCSD)",
    url: "https://www.rcsd.org/",
  },
  socalGas: {
    label: "SoCalGas Natural Gas Safety & Emergency Guidance",
    url: "https://www.socalgas.com/stay-safe/emergency-information",
  },
  epaWaterQuality: {
    label: "U.S. EPA Ground Water and Drinking Water",
    url: "https://www.epa.gov/ground-water-and-drinking-water",
  },
} as const;
