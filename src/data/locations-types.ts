import type { RichParagraph } from "@/components/RichText";

export interface LocationSection {
  heading: string;
  paragraphs: RichParagraph[];
}

export interface LocationFaq {
  question: string;
  answer: string;
}

export interface LocationItem {
  slug: string;
  name: string;
  cityState: string;
  zipCode: string;
  corridors: string;
  waterProvider: string;
  shortSummary: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  image: string;
  imageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  localHighlights: string[];
  sections: LocationSection[];
  whenToCall: string[];
  whatToHaveReady: string[];
  faqs: LocationFaq[];
  nearbySlugs: string[];
}
