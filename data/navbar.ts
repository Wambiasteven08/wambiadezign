import {
  FaqIcon,
  FeatureIcon,
  PrivacyIcon,
  ProcessIcon,
  TeamIcon,
  TermsIcon,
} from '@/components/shared/icons';
import type { MegaMenuFeature, MegaMenuItem, NavItem } from '@/interface';

export const navItems: NavItem[] = [
  { title: 'About us', href: '/about' },
  { title: 'Services', href: '/services' },
  { title: 'Projects', href: '/projects' },
  { title: 'Blog', href: '/blog' },
];

export const allPagesMenuColumns: MegaMenuItem[][] = [
  [
    {
      title: 'Team',
      href: '/team',
      description: 'Meet the experts',
      icon: TeamIcon,
    },
    {
      title: 'FAQ',
      href: '/faq',
      description: 'Common questions',
      icon: FaqIcon,
    },
  ],
  [
    {
      title: 'Process',
      href: '/process',
      description: 'Discovery to launch',
      icon: ProcessIcon,
    },
    {
      title: 'Features',
      href: '/features',
      description: 'What we deliver',
      icon: FeatureIcon,
    },
    {
      title: 'Privacy Policy',
      href: '/privacy-policy',
      description: 'How we handle data',
      icon: PrivacyIcon,
    },
    {
      title: 'Terms & Conditions',
      href: '/terms-conditions',
      description: 'Service engagement terms',
      icon: TermsIcon,
    },
  ],
];

export const allPagesMenuItems = allPagesMenuColumns.flat();

export const megaMenuFeature: MegaMenuFeature = {
  title: 'Featured Case Study',
  href: '/projects',
  description:
    'See how we help brands grow with design, development, and digital strategy.',
  imageAlt: 'Featured digital agency project',
};

export const mobileNavItems: NavItem[] = navItems;
