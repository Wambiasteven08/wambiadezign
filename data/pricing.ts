export const includedFeatures = [
  'Pages & deliverables',
  'UI/UX design',
  'Web development',
  'Brand strategy',
  'Digital marketing',
];

export interface PricingPlan {
  name: string;
  price: string;
  description: string;
  pageLabel: string;
  features: boolean[];
  buttonText: string;
  featured: boolean;
  delay: number;
}

export const pricingPlans: PricingPlan[] = [
  {
    name: 'Starter',
    price: '$2,500',
    description: 'Monthly retainer for focused launches and early-stage brands',
    pageLabel: 'Up to 5 pages',
    features: [true, true, false, false],
    buttonText: 'Start a project',
    featured: false,
    delay: 0.5,
  },
  {
    name: 'Growth',
    price: '$5,500',
    description: 'For brands scaling design, development, and marketing together',
    pageLabel: 'Up to 12 pages',
    features: [true, true, true, false],
    buttonText: 'Start a project',
    featured: true,
    delay: 0.6,
  },
  {
    name: 'Scale',
    price: 'Custom',
    description: 'Tailored scope for ambitious brands and long-term partnerships',
    pageLabel: 'Unlimited scope',
    features: [true, true, true, true],
    buttonText: 'Book a call',
    featured: false,
    delay: 0.7,
  },
];
