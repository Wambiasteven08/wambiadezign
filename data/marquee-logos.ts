import type { StaticImageData } from 'next/image';
import african_originals from '@/public/images/clients/african-originals.png';
import grounded from '@/public/images/clients/grounded.png';
import hellenas_kitchen from '@/public/images/clients/hellenas-kitchen.png';
import kenya_airways from '@/public/images/clients/kenya-airways.png';
import kenya_railways from '@/public/images/clients/kenya-railways.png';
import ministry_of_ict from '@/public/images/clients/ministry-of-ict.png';
import silentnight from '@/public/images/clients/silentnight.png';
import sportsbet from '@/public/images/clients/sportsbet.png';
import wrc from '@/public/images/clients/wrc.png';
import zoho from '@/public/images/clients/zoho.png';

export interface MarqueeLogo {
  src: StaticImageData;
  alt: string;
  /** Display height in px at hero size, balanced for each logo's shape */
  height: number;
}

// Wambia Dezign clients (white marks, shown on the home hero and About page)
export const marqueeLogos: MarqueeLogo[] = [
  { src: african_originals, alt: 'African Originals', height: 43 },
  { src: grounded, alt: 'Grounded', height: 27 },
  { src: hellenas_kitchen, alt: "Hellena's Kitchen", height: 44 },
  { src: kenya_airways, alt: 'Kenya Airways', height: 30 },
  { src: kenya_railways, alt: 'Kenya Railways', height: 52 },
  { src: ministry_of_ict, alt: 'Ministry of Information, Communications and the Digital Economy', height: 29 },
  { src: silentnight, alt: 'Silentnight', height: 38 },
  { src: sportsbet, alt: 'Sportsbet.io', height: 26 },
  { src: wrc, alt: 'WRC World Rally Championship', height: 40 },
  { src: zoho, alt: 'Zoho', height: 41 },
];
