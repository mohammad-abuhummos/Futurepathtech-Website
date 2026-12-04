export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  initial: string;
  tone: "lime" | "sky";
};

/** Approved quotes only. An empty list hides the cards in production. */
export const testimonials: Testimonial[] = [];
