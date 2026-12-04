export type CaseStudy = {
  image: string;
  imageAlt: string;
  client: string;
  work: string;
  result: string;
};

/** Real case studies only. An empty list hides the cards in production. */
export const caseStudies: CaseStudy[] = [];
