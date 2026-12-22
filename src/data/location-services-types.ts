import type { RichParagraph } from "@/components/RichText";

export interface LocationServiceFaq {
  question: string;
  answer: string;
}

export interface LocationServiceContent {
  locationSlug: string;
  serviceSlug: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  heroSummary: string;
  localScenarioTitle: string;
  localScenarioBadge: string;
  bannerImage: string;
  bannerAlt: string;
  bodyImage: string;
  bodyImageAlt: string;
  localSymptoms: string[];
  sections: {
    heading: string;
    paragraphs: RichParagraph[];
  }[];
  scopeFactors: string[];
  whenToCall: string[];
  whatToHaveReady: string[];
  faqs: LocationServiceFaq[];
}
