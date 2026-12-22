import type { RichParagraph } from "@/components/RichText";

export interface ServiceSection {
  heading: string;
  paragraphs: RichParagraph[];
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  name: string;
  shortTagline: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  heroBadge: string;
  image: string;
  imageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  symptoms: string[];
  pricingFactors: string[];
  sections: ServiceSection[];
  whenToCall: string[];
  whatToHaveReady: string[];
  faqs: ServiceFaq[];
  relatedServiceSlugs: string[];
}
