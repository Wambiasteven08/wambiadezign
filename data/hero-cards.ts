import data from './hero-banners.json';

// Edited from the dashboard (Pages CMS): "Homepage banners"
export interface HeroCardData {
  title: string;
  icon: string;
  image: string;
  imageAlt?: string;
}

export const heroCards: HeroCardData[] = data.banners;
