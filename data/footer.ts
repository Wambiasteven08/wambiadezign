import {
  BehanceIcon,
  DribbbleIcon,
  InstagramIcon,
  PackageIcon,
} from '@/components/shared/icons';
import type { FooterColumn, SocialLink } from '@/interface';
import site from './site.json';

export const footerDescription = `${site.address}
${site.phone} · ${site.email}`;

// Replace each href with the studio's own profile link
export const footerSocialLinks: SocialLink[] = [
  {
    title: 'Instagram',
    label: 'Wambia Dezign on Instagram',
    href: site.instagram,
    icon: InstagramIcon,
  },
  {
    title: 'Behance',
    label: 'Wambia Dezign on Behance',
    href: site.behance,
    icon: BehanceIcon,
  },
  {
    title: 'Dribbble',
    label: 'Wambia Dezign on Dribbble',
    href: site.dribbble,
    icon: DribbbleIcon,
  },
  {
    title: 'Packaging of the World',
    label: 'Wambia Dezign on Packaging of the World',
    href: site.packagingOfTheWorld,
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
