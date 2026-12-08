import img1 from '@/public/images/ns-img-01.jpg';
import img2 from '@/public/images/ns-img-02.jpg';
import img3 from '@/public/images/ns-img-03.jpg';
import img4 from '@/public/images/ns-img-04.jpg';
import img5 from '@/public/images/ns-img-05.jpg';
import img6 from '@/public/images/ns-img-06.jpg';
import img7 from '@/public/images/ns-img-07.jpg';
import img8 from '@/public/images/ns-img-08.jpg';
import type { StaticImageData } from 'next/image';

export interface HeroCardData {
  title: string;
  icon: string;
  image: StaticImageData;
  imageAlt: string;
}

export const heroCards: HeroCardData[] = [
  { title: 'Brand Identity Studio', icon: 'ns-shape-1', image: img1, imageAlt: 'Brand Identity Studio' },
  { title: 'Product Design Lab', icon: 'ns-shape-12', image: img2, imageAlt: 'Product Design Lab' },
  { title: 'Digital Experience', icon: 'ns-shape-24', image: img3, imageAlt: 'Digital Experience' },
  { title: 'Growth Marketing', icon: 'ns-shape-36', image: img4, imageAlt: 'Growth Marketing' },
  { title: 'Motion & Visual', icon: 'ns-shape-48', image: img5, imageAlt: 'Motion and Visual' },
  { title: 'Web Platform Build', icon: 'ns-shape-60', image: img6, imageAlt: 'Web Platform Build' },
  { title: 'Creative Strategy', icon: 'ns-shape-72', image: img7, imageAlt: 'Creative Strategy' },
  { title: 'Launch & Scale', icon: 'ns-shape-84', image: img8, imageAlt: 'Launch and Scale' },
  { title: 'UI Systems Studio', icon: 'ns-shape-8', image: img1, imageAlt: 'UI Systems Studio' },
  { title: 'Content Campaigns', icon: 'ns-shape-18', image: img2, imageAlt: 'Content Campaigns' },
  { title: 'Ecommerce Builds', icon: 'ns-shape-28', image: img3, imageAlt: 'Ecommerce Builds' },
  { title: 'SaaS Product Launch', icon: 'ns-shape-42', image: img4, imageAlt: 'SaaS Product Launch' },
  { title: 'Performance Ads', icon: 'ns-shape-56', image: img5, imageAlt: 'Performance Ads' },
  { title: 'Conversion Design', icon: 'ns-shape-70', image: img6, imageAlt: 'Conversion Design' },
];
