import type { Testimonial } from '@/interface';
import data from './testimonials.json';

// Edited from the dashboard (Pages CMS): "Testimonials"
export interface TestimonialEntry {
  quote: string;
  highlight?: string;
  name: string;
  role: string;
  photo: string;
  showOnHomepage?: boolean;
}

export const testimonials: TestimonialEntry[] = data.testimonials;

const toCard = (entry: TestimonialEntry): Testimonial => {
  const highlight = entry.highlight?.trim() ?? '';
  const index = highlight ? entry.quote.indexOf(highlight) : -1;
  return {
    name: entry.name,
    jobTitle: entry.role,
    image: entry.photo,
    quoteBefore: index >= 0 ? entry.quote.slice(0, index).trim() : entry.quote,
    quoteHighlight: index >= 0 ? highlight : '',
    quoteAfter: index >= 0 ? entry.quote.slice(index + highlight.length).trim() : '',
  };
};

// Homepage: testimonials marked "Show on homepage", arranged in three columns
const homeCards = testimonials.filter((entry) => entry.showOnHomepage).map(toCard);
export const testimonialColumns: Testimonial[][] = [0, 1, 2].map((column) =>
  homeCards.filter((_, index) => index % 3 === column)
);
