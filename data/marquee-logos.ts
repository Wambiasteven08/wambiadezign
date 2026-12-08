import asana from '@/public/images/icons/asana-metal.svg';
import mantio from '@/public/images/icons/client-logo-1.svg';
import dropbox from '@/public/images/icons/dropbox-metal.svg';
import hotjar from '@/public/images/icons/hotjar-metal.svg';
import lattice from '@/public/images/icons/lattice-metal.svg';
import notion from '@/public/images/icons/notion-metal.svg';
import outreach from '@/public/images/icons/outreach-metal.svg';
import scapic from '@/public/images/icons/scapic-metal.svg';
import type { StaticImageData } from 'next/image';

export interface MarqueeLogo {
  src: StaticImageData;
  alt: string;
}

export const marqueeLogos: MarqueeLogo[] = [
  { src: scapic, alt: 'Scapic' },
  { src: lattice, alt: 'Lattice' },
  { src: notion, alt: 'Notion' },
  { src: asana, alt: 'Asana' },
  { src: outreach, alt: 'Outreach' },
  { src: dropbox, alt: 'Dropbox' },
  { src: mantio, alt: 'Mantio' },
  { src: hotjar, alt: 'Hotjar' },
];
