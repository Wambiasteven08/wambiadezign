import { testimonials } from './testimonials';

// Testimonials page: every testimonial from the dashboard
export interface Review {
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

export const reviews: Review[] = testimonials.map((entry) => ({
  quote: entry.quote,
  name: entry.name,
  role: entry.role,
  avatar: entry.photo,
}));
