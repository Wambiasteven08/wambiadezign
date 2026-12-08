import type { StaticImageData } from 'next/image';
import type { ComponentType, SVGProps } from 'react';

export type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

export type Project = {
  href: string;
  image: StaticImageData | string;
  imageAlt: string;
  title: string;
  subtitle: string;
};

export type SquadMember = {
  href: string;
  image: StaticImageData;
  name: string;
  role: string;
  social: string;
  direction: 'up' | 'down' | 'left' | 'right';
  delay: number;
  position: string;
};

export type StatCard = {
  logo: StaticImageData;
  logoAlt: string;
  value?: number;
  suffix?: string;
  label?: string;
  fractionDigits?: number;
  tall?: boolean;
};

export type Testimonial = {
  name: string;
  jobTitle: string;
  image: StaticImageData;
  quoteBefore: string;
  quoteHighlight: string;
  quoteAfter: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type ServiceItem = {
  icon: string;
  title: string;
  description: string;
  href: string;
};

export type TeamReview = {
  quote: string;
  name: string;
  jobTitle: string;
  avatar: StaticImageData;
  rating: string;
};

export type NavItem = {
  title: string;
  href: string;
};

export type MegaMenuItem = NavItem & {
  description: string;
  icon: IconComponent;
};

export type MegaMenuFeature = NavItem & {
  description: string;
  imageAlt: string;
};

export type FooterColumn = {
  title: string;
  links: NavItem[];
};

export type SocialLink = NavItem & {
  label: string;
  icon: IconComponent;
};

export interface MarkdownData {
  slug: string;
  content: string;
  [key: string]: unknown;
}

export interface BlogPost extends MarkdownData {
  title: string;
  description: string;
  author: string;
  authorImage: string;
  date: string;
  dateTime: string;
  readTime: string;
  coverImage: string;
  order: number;
  tag: string;
}

export interface TeamDetail extends MarkdownData {
  name: string;
  role: string;
  image: string;
  phone: string;
  email: string;
  bio: string;
  order: number;
  showHomePage?: boolean;
  cardImage?: string;
  social?: string;
  direction?: 'up' | 'down' | 'left' | 'right';
  position?: string;
}

export interface ServiceCategory {
  title: string;
  id: string;
}

export interface ServiceDetail extends MarkdownData {
  title: string;
  description: string;
  iconClass?: string;
  categories?: ServiceCategory[];
  clientQuote?: string;
  clientName?: string;
  clientRole?: string;
  clientAvatar?: string;
  order?: number;
  showHomePage?: boolean;
  showUseCases?: boolean;
  showIntegration?: boolean;
  integrationOrder?: number;
  subtitle?: string;
  excerpt?: string;
  image?: string;
  imageAlt?: string;
  features?: string[];
  ctaText?: string;
}

export interface ProjectMeta {
  client: string;
  year: string;
  services: string;
  location: string;
  duration: string;
}

export interface ProjectTestimonial {
  name: string;
  role: string;
  avatar: string;
  quote: string;
}

export interface ProjectDetail extends MarkdownData {
  title: string;
  titleItalic?: string;
  excerpt: string;
  heroImage: string;
  order: number;
  details: ProjectMeta;
  before: string[];
  after: string[];
  testimonial: ProjectTestimonial;
  closingParagraph?: string;
  showHomePage?: boolean;
  image?: string;
  imageAlt?: string;
}
