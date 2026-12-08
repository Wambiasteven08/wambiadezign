import type { FaqItem } from '@/interface';

export const generalFaqs: FaqItem[] = [
  {
    question: 'What services does Wambia Dezign provide?',
    answer:
      'We specialize in UI/UX design, web development, brand strategy, and digital marketing. Whether you need a full rebrand, a new marketing site, or an ongoing creative retainer, we tailor our team to your goals and budget.',
  },
  {
    question: 'How long does a typical project take?',
    answer:
      'Timelines vary by scope. Brand identity projects run 4–6 weeks, marketing websites 6–10 weeks, and product design engagements 8–12 weeks. We provide a detailed timeline during discovery and share progress updates at every milestone.',
  },
  {
    question: 'What is your creative process?',
    answer:
      'We follow a four-phase approach: discover (research and strategy), define (wireframes and creative direction), design (visual and interaction design), and deliver (development, QA, and launch). You approve each phase before we proceed.',
  },
  {
    question: 'Do you offer retainer partnerships?',
    answer:
      "Yes. Retainers provide dedicated monthly hours for design, development, or marketing support. They're ideal for teams that need consistent creative output without building an in-house department. We offer flexible tiers to match your needs.",
  },
  {
    question: 'Who owns the final deliverables and IP?',
    answer:
      'Upon final payment, you receive full ownership of all approved deliverables — design files, code, brand assets, and documentation. We retain the right to showcase completed work in our portfolio unless a confidentiality agreement specifies otherwise.',
  },
  {
    question: 'How do I get started with a project?',
    answer:
      "Submit a project inquiry through our contact form with a brief overview of your goals, timeline, and budget range. We'll schedule a discovery call within two business days to discuss scope and next steps.",
  },
];

export const updatesFaqs: FaqItem[] = [
  {
    question: 'How do you keep clients updated during a project?',
    answer:
      'Every project includes a dedicated account lead and a shared workspace where you can review designs, leave feedback, and track milestones. We send weekly progress summaries and schedule check-ins at each phase gate.',
  },
  {
    question: 'What happens at each project milestone?',
    answer:
      'Milestones mark the end of each phase — discovery, wireframes, visual design, and launch. At each one, we present deliverables for your review, incorporate feedback, and obtain sign-off before moving to the next stage.',
  },
  {
    question: 'Can I request changes after a deliverable is approved?',
    answer:
      'Each phase includes a defined number of revision rounds. Changes after sign-off are handled as change requests with updated timelines and costs, so there are never surprises on either side.',
  },
  {
    question: 'What does the handoff and launch process look like?',
    answer:
      'Before launch, we deliver all source files, style guides, and documentation. For web projects, we handle deployment, QA testing, and a post-launch support window to address any issues that arise in production.',
  },
  {
    question: 'Do you provide post-launch support?',
    answer:
      'Every project includes 30 days of post-launch support for bug fixes and minor adjustments. Ongoing maintenance, optimization, and new feature work are available through retainer agreements.',
  },
  {
    question: 'How are project delays communicated?',
    answer:
      'If a timeline shift is needed — due to scope changes, feedback delays, or unforeseen complexity — we notify you immediately with a revised schedule and options. Transparency is built into every engagement.',
  },
];

export const privacyFaqs: FaqItem[] = [
  {
    question: 'What is privacy in the digital world?',
    answer:
      'Your online presence can disclose a wealth of personal information—your habits, whereabouts, and even your identity. Safeguarding your privacy is crucial in thwarting identity theft, avoiding unwanted surveillance, and preventing the misuse of your private information.',
  },
  {
    question: 'Why is online privacy important?',
    answer:
      'Your online presence can disclose a wealth of personal information—your habits, whereabouts, and even your identity. Safeguarding your privacy is crucial in thwarting identity theft, avoiding unwanted surveillance, and preventing the misuse of your private information.',
  },
  {
    question: 'How can I protect my privacy online?',
    answer:
      'Your online presence can disclose a wealth of personal information—your habits, whereabouts, and even your identity. Safeguarding your privacy is crucial in thwarting identity theft, avoiding unwanted surveillance, and preventing the misuse of your private information.',
  },
  {
    question: 'Are my messages really private?',
    answer:
      'Your online presence can disclose a wealth of personal information—your habits, whereabouts, and even your identity. Safeguarding your privacy is crucial in thwarting identity theft, avoiding unwanted surveillance, and preventing the misuse of your private information.',
  },
  {
    question: 'What data do websites collect about me?',
    answer:
      'Your online presence can disclose a wealth of personal information—your habits, whereabouts, and even your identity. Safeguarding your privacy is crucial in thwarting identity theft, avoiding unwanted surveillance, and preventing the misuse of your private information.',
  },
  {
    question: 'What is a privacy policy?',
    answer:
      'Your online presence can disclose a wealth of personal information—your habits, whereabouts, and even your identity. Safeguarding your privacy is crucial in thwarting identity theft, avoiding unwanted surveillance, and preventing the misuse of your private information.',
  },
];

export const termsFaqs: FaqItem[] = [
  {
    question: 'What are terms & conditions?',
    answer:
      'Accepting the Terms & Conditions ensures that you understand your rights, responsibilities, and our policies while working with Wambia Dezign. It protects both you and our agency.',
  },
  {
    question: 'Why do i need to accept the terms & conditions?',
    answer:
      'Accepting the Terms & Conditions ensures that you understand your rights, responsibilities, and our policies while working with Wambia Dezign. It protects both you and our agency.',
  },
  {
    question: 'Can the terms & conditions change?',
    answer:
      'Accepting the Terms & Conditions ensures that you understand your rights, responsibilities, and our policies while working with Wambia Dezign. It protects both you and our agency.',
  },
  {
    question: 'What happens if I violate the terms & conditions?',
    answer:
      'Accepting the Terms & Conditions ensures that you understand your rights, responsibilities, and our policies while working with Wambia Dezign. It protects both you and our agency.',
  },
  {
    question: 'Where can I read the full terms & conditions?',
    answer:
      'Accepting the Terms & Conditions ensures that you understand your rights, responsibilities, and our policies while working with Wambia Dezign. It protects both you and our agency.',
  },
  {
    question: 'What kind of activities are prohibited under your terms?',
    answer:
      'Accepting the Terms & Conditions ensures that you understand your rights, responsibilities, and our policies while working with Wambia Dezign. It protects both you and our agency.',
  },
];

export interface FaqTab {
  label: string;
  items: FaqItem[];
}

export const faqTabs: FaqTab[] = [
  { label: 'General', items: generalFaqs },
  { label: 'Updates', items: updatesFaqs },
  { label: 'Privacy', items: privacyFaqs },
  { label: 'Terms & Condition', items: termsFaqs },
];
