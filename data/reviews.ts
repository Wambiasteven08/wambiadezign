import avatar1 from '@/public/images/ns-avatar-1.png';
import avatar3 from '@/public/images/ns-avatar-3.png';
import avatar4 from '@/public/images/ns-avatar-4.png';
import avatar5 from '@/public/images/ns-avatar-5.png';
import avatar6 from '@/public/images/ns-avatar-6.png';
import type { StaticImageData } from 'next/image';

export interface Review {
  quote: string;
  name: string;
  role: string;
  avatar: StaticImageData;
}

export const reviews: Review[] = [
  {
    quote:
      'Wambia Dezign rebuilt our entire brand and website in 10 weeks. The new site doubled our inbound leads within the first quarter. Their team was responsive, creative, and genuinely invested in our success.',
    name: 'Sarah Johnson',
    role: 'CTO, TechStartup',
    avatar: avatar1,
  },
  {
    quote:
      'The redesign process was smooth from wireframes to launch. Our bounce rate dropped 40% and time on site nearly tripled. They understood our audience and delivered exactly what we needed.',
    name: 'Michael Chen',
    role: 'Web Developer, DesignCo',
    avatar: avatar3,
  },
  {
    quote:
      "We've partnered with Wambia Dezign on 15+ client projects. Their design quality, clean code, and on-time delivery make them our go-to agency. Clients consistently praise the work.",
    name: 'Emily Rodriguez',
    role: 'Agency Owner, WebSolutions',
    avatar: avatar4,
  },
  {
    quote:
      'Our e-commerce redesign increased conversions by 65% in the first month. Wambia Dezign optimized the checkout flow, improved product pages, and integrated analytics so we could track every improvement.',
    name: 'David Kim',
    role: 'E-commerce Manager, ShopHub',
    avatar: avatar5,
  },
  {
    quote:
      'Security and quality were non-negotiable for our fintech launch. Wambia Dezign followed best practices throughout — secure handoffs, thorough QA, and documentation we could trust. Two years later, still going strong.',
    name: 'Rachel Thompson',
    role: 'IT Director, SecureCorp',
    avatar: avatar6,
  },
];
