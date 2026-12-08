import avatar10 from '@/public/images/ns-avatar-10.jpg';
import avatar11 from '@/public/images/ns-avatar-11.jpg';
import avatar12 from '@/public/images/ns-avatar-12.jpg';
import avatar4 from '@/public/images/ns-avatar-4.jpg';
import avatar5 from '@/public/images/ns-avatar-5.jpg';
import avatar6 from '@/public/images/ns-avatar-6.jpg';
import type { Testimonial } from '@/interface';

const quoteBefore = 'The photos were sharp, clean,';
const quoteHighlight = 'and made our website look premium.';
const quoteAfter = 'They truly captured the essence of our brand.';

const withQuote = (
  partial: Pick<Testimonial, 'name' | 'jobTitle' | 'image'>
): Testimonial => ({
  ...partial,
  quoteBefore,
  quoteHighlight,
  quoteAfter,
});

export const testimonialColumns: Testimonial[][] = [
  [
    withQuote({ name: 'Liam Harper', jobTitle: 'Dog Trainer', image: avatar4 }),
    withQuote({ name: 'Maya Collins', jobTitle: 'Nursing Assistant', image: avatar5 }),
  ],
  [
    withQuote({ name: 'Ethan Brooks', jobTitle: 'President of Sales', image: avatar6 }),
    withQuote({ name: 'Zoe Mitchell', jobTitle: 'Web Designer', image: avatar10 }),
  ],
  [
    withQuote({ name: 'Noah Bennett', jobTitle: 'Marketing Coordinator', image: avatar11 }),
    withQuote({ name: 'Ava Morgan', jobTitle: 'Medical Assistant', image: avatar12 }),
  ],
];
