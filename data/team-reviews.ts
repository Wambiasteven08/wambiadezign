import avatar1 from '@/public/images/ns-avatar-1.png';
import avatar2 from '@/public/images/ns-avatar-2.png';
import avatar3 from '@/public/images/ns-avatar-3.png';
import avatar4 from '@/public/images/ns-avatar-4.png';
import type { TeamReview } from '@/interface';

export const teamReviews: TeamReview[] = [
  {
    quote:
      'Wambia Dezign rebuilt our brand identity and website from the ground up. The new site doubled our demo requests within the first quarter.',
    name: 'Sarah Johnson',
    jobTitle: 'CMO, Vertex Labs',
    avatar: avatar1,
    rating: '4.9',
  },
  {
    quote:
      'Their UX team understood our product immediately. The redesign cut onboarding drop-off by 40% and our NPS jumped significantly.',
    name: 'Michael Chen',
    jobTitle: 'Founder, Scalepath',
    avatar: avatar2,
    rating: '5.0',
  },
  {
    quote:
      'We hired Wambia Dezign for a full rebrand and launch campaign. They delivered on time, on budget, and the results exceeded every KPI we set.',
    name: 'Emma Rodriguez',
    jobTitle: 'Brand Director, Lumina Co.',
    avatar: avatar3,
    rating: '4.8',
  },
  {
    quote:
      'From strategy to development, Wambia Dezign felt like an extension of our team. Clear communication and exceptional craft on every deliverable.',
    name: 'Jaks Rodriguez',
    jobTitle: 'VP Marketing, Northwind',
    avatar: avatar4,
    rating: '3.8',
  },
];
