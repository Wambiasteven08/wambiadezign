import img67 from '@/public/images/ns-img-67.png';
import img68 from '@/public/images/ns-img-68.png';
import img69 from '@/public/images/ns-img-69.png';
import img70 from '@/public/images/ns-img-70.png';
import img71 from '@/public/images/ns-img-71.png';
import img72 from '@/public/images/ns-img-72.png';
import type { StaticImageData } from 'next/image';

export interface FeatureCard {
  image: StaticImageData;
  imageAlt: string;
  title: string;
  description: string;
  delay: number;
}

export const featureCards: FeatureCard[] = [
  {
    image: img67,
    imageAlt: 'Brand strategy',
    title: 'Brand strategy & identity',
    description:
      'Position your business with a clear voice, visual identity, and messaging that resonates with your audience.',
    delay: 0.5,
  },
  {
    image: img68,
    imageAlt: 'Web design',
    title: 'Web design & UX',
    description:
      'Beautiful, user-centered interfaces designed to convert visitors into customers across every device.',
    delay: 0.6,
  },
  {
    image: img69,
    imageAlt: 'Mobile apps',
    title: 'Mobile & web apps',
    description:
      'Custom applications built for performance, scalability, and seamless user experiences.',
    delay: 0.7,
  },
  {
    image: img70,
    imageAlt: 'Digital marketing',
    title: 'Digital marketing',
    description:
      'SEO, paid media, and content strategies that drive traffic, leads, and measurable growth.',
    delay: 0.8,
  },
  {
    image: img71,
    imageAlt: 'E-commerce solutions',
    title: 'E-commerce solutions',
    description:
      'Online stores with smooth checkout flows, product management, and conversion optimization.',
    delay: 0.9,
  },
  {
    image: img72,
    imageAlt: 'Analytics and reporting',
    title: 'Analytics & reporting',
    description:
      'Track performance with dashboards and insights that help you make smarter business decisions.',
    delay: 1,
  },
];
