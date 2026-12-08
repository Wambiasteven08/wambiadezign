import {
  BehanceIcon,
  DribbbleIcon,
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  YoutubeIcon,
} from '@/components/shared/icons';
import type { FooterColumn, SocialLink } from '@/interface';

export const footerDescription =
  'Nexsas is a digital agency that designs, builds, and grows brands through UI/UX, web development, brand strategy, and marketing that converts.';

export const footerSocialLinks: SocialLink[] = [
  {
    title: 'Facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com',
    icon: FacebookIcon,
  },
  {
    title: 'Instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com',
    icon: InstagramIcon,
  },
  {
    title: 'Youtube',
    label: 'Youtube',
    href: 'https://www.youtube.com',
    icon: YoutubeIcon,
  },
  {
    title: 'LinkedIn',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com',
    icon: LinkedinIcon,
  },
  {
    title: 'Dribble',
    label: 'Dribble',
    href: 'https://www.dribbble.com',
    icon: DribbbleIcon,
  },
  {
    title: 'Behance',
    label: 'Behance',
    href: 'https://www.behance.net',
    icon: BehanceIcon,
  },
];

export const footerColumns: FooterColumn[] = [
  {
    title: 'Company',
    links: [
      { title: 'About Us', href: '/about' },
      { title: 'Team', href: '/team' },
      { title: 'Contact Us', href: '/contact' },
    ],
  },
  {
    title: 'Support',
    links: [
      { title: 'FAQ', href: '/faq' },
      { title: 'Process', href: '/process' },
      { title: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Legal Policies',
    links: [
      { title: 'Terms & Conditions', href: '/terms-conditions' },
      { title: 'Privacy Policy', href: '/privacy-policy' },
    ],
  },
];

export const footerCopyright =
  'Copyright (c)Pixels71. Nexsas - digital agency for modern brands';
