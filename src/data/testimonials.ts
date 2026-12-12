export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  company: string;
}

/**
 * Testimonials are intentionally disabled until genuine client quotes are supplied.
 * To enable, set `enabled: true` and add verified entries to `items`.
 */
export const testimonialsConfig: {
  enabled: boolean;
  heading: string;
  subheading: string;
  items: TestimonialItem[];
} = {
  enabled: false,
  heading: 'Client Perspectives',
  subheading: 'Words from founders and teams I have collaborated with.',
  items: [],
};

