export interface ProcessStep {
  step: string;
  icon: string;
  title: string;
  description: string;
  points: string[];
  colStart?: boolean;
}

export const processSteps: ProcessStep[] = [
  {
    step: 'Step 1',
    icon: 'ns-shape-36',
    title: 'Discovery & strategy',
    description:
      'We learn your business, audience, and goals — then define scope, priorities, and a roadmap that sets the project up for success.',
    points: [
      'Stakeholder interviews & research',
      'Competitive & audience analysis',
      'Clear project brief & timeline',
    ],
  },
  {
    step: 'Step 2',
    icon: 'ns-shape-8',
    title: 'Design & prototyping',
    description:
      'We shape the experience — wireframes, visual design, and interactive prototypes your team can review and refine.',
    points: [
      'UX wireframes & user flows',
      'Brand-aligned visual design',
      'Clickable prototypes for feedback',
    ],
  },
  {
    step: 'Step 3',
    icon: 'ns-shape-2',
    title: 'Build & develop',
    description:
      'Our engineers bring designs to life with clean code, responsive layouts, and integrations that fit your existing stack.',
    points: [
      'Front-end & back-end development',
      'CMS & third-party integrations',
      'Performance & accessibility checks',
    ],
  },
  {
    step: 'Step 4',
    icon: 'ns-shape-36',
    title: 'Test & refine',
    description:
      'We run QA across devices and browsers, gather your feedback, and polish every detail before go-live.',
    points: [
      'Cross-browser & device testing',
      'Client review rounds',
      'Bug fixes & final adjustments',
    ],
    colStart: true,
  },
  {
    step: 'Step 5',
    icon: 'ns-shape-8',
    title: 'Launch & support',
    description:
      'We deploy, monitor, and hand over documentation — with ongoing support to keep your digital presence performing.',
    points: [
      'Smooth deployment & go-live',
      'Training & documentation handoff',
      'Post-launch optimization & care',
    ],
  },
];
