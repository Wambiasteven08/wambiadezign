import img13 from '@/public/images/ns-img-13.jpg';
import img26 from '@/public/images/ns-img-26.jpg';
import img28 from '@/public/images/ns-img-28.jpg';
import type { StaticImageData } from 'next/image';

export interface ProcessCardData {
  step: string;
  label: string;
  title: string;
  image: StaticImageData;
  imageAlt: string;
}

export const processCards: ProcessCardData[] = [
  {
    step: '.01',
    label: 'Clarity before creativity',
    title: 'Deep Discovery & Strategic Planning',
    image: img13,
    imageAlt: 'process-1',
  },
  {
    step: '.02',
    label: 'Project Kick-of',
    title: 'User-Centered Design Development',
    image: img26,
    imageAlt: 'process-2',
  },
  {
    step: '.03',
    label: 'Project Launch',
    title: 'Scalable Development & Optimization',
    image: img28,
    imageAlt: 'process-3',
  },
];
