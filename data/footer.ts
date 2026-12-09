import {
  BehanceIcon,
  DribbbleIcon,
  InstagramIcon,
  PackageIcon,
} from '@/components/shared/icons';
import type { FooterColumn, SocialLink } from '@/interface';

export const footerDescription =
  'Titan Complex, 3rd Floor, Chaka Road, Nairobi\n+254 737 001 324 · work@wambiadzgn.com';

// Replace each href with the studio's own profile link
export const footerSocialLinks: SocialLink[] = [
  {
    title: 'Instagram',
    label: 'Wambia Dezign on Instagram',
    href: 'https://www.instagram.com',
    icon: InstagramIcon,
  },
  {
    title: 'Behance',
    label: 'Wambia Dezign on Behance',
    href: 'https://www.behance.net',
    icon: BehanceIcon,
  },
  {
    title: 'Dribbble',
    label: 'Wambia Dezign on Dribbble',
    href: 'https://dribbble.com',
    icon: DribbbleIcon,
  },
  {
    title: 'Packaging of the World',
    label: 'Wambia Dezign on Packaging of the World',
    href: 'https://packagingoftheworld.com',
    icon: PackageIcon,
  },
]

export const footerColumns: FooterColumn[] = [
  {
    title: 'Menu',
    links: [
      { title: 'Home', href: '/' },
      { title: 'About Us', href: '/about' },
      { title: 'Services', href: '/services' },
      { title: 'Projects', href: '/projects' },
      { title: 'Contact Us', href: '/contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { title: 'Terms & Conditions', href: '/terms-conditions' },
      { title: 'Privacy Policy', href: '/privacy-policy' },
    ],
  },
];

export const footerCopyright =
  `© ${new Date().getFullYear()} Wambia Dezign`;
