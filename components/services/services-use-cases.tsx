import RevealAnimation from '@/components/animation/reveal-animation';
import Badge from '@/components/shared/ui/badge/badge';
import ButtonPrimaryV2 from '@/components/shared/ui/button/button-primary-v2';
import { cn } from '@/utils/cn';
import Link from 'next/link';

const useCases = [
  {
    title: 'Building & Growing Brands',
    description:
      'From new business ventures to established organisations looking to evolve, we create brand identities and visual systems that establish recognition, communicate value and build consistency.',
    iconClass: 'ns-shape-6',
    href: '/services/visual-identity-design',
  },
  {
    title: 'Marketing & Advertising',
    description:
      'We develop creative campaigns and marketing materials that help businesses promote their offerings, communicate their message and connect with their target audiences.',
    iconClass: 'ns-shape-5',
    href: '/services/marketing-and-campaigns',
  },
  {
    title: 'Digital Transformation',
    description:
      'We help businesses establish and strengthen their digital presence through thoughtfully designed websites, intuitive interfaces and functional digital platforms.',
    iconClass: 'ns-shape-3',
    href: '/services/web-development',
  },
  {
    title: 'Products & Packaging',
    description:
      'We help businesses present their products through thoughtful packaging, product visuals and print materials that communicate quality and strengthen brand recognition.',
    iconClass: 'ns-shape-8',
    href: '/services/packaging-design',
  },
];

const ServicesUseCases = () => {
  return (
    <section className="bg-background-2 pt-[80px] pb-[80px] xl:pb-[200px]">
      <div className="main-container">
        <div className="mb-[70px] flex flex-col items-center justify-between gap-6 lg:flex-row lg:items-end lg:gap-16">
          <div className="flex-1 text-center lg:text-left">
            <div className="space-y-3">
              <RevealAnimation delay={0.1}>
                <div className="flex justify-center lg:justify-start">
                  <Badge text="Use cases" />
                </div>
              </RevealAnimation>
              <RevealAnimation delay={0.2}>
                <h2 className="mx-auto max-w-[560px] lg:mx-0">
                  Creative solutions for different possibilities.
                </h2>
              </RevealAnimation>
            </div>
          </div>
          <div className="flex-1 text-center lg:text-left">
            <RevealAnimation delay={0.3}>
              <p className="mx-auto max-w-[560px] lg:mx-0">
                Every business has a different story, challenge and ambition. We apply our creative
                expertise across different industries and applications, helping businesses and
                organisations communicate, connect and grow through design.
              </p>
            </RevealAnimation>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {useCases.map((useCase, index) => (
            <RevealAnimation key={useCase.title} delay={0.4 + index * 0.1}>
              <article className="border-stroke-1 bg-background-2 flex h-full flex-col gap-6 rounded-2xl border p-6 md:p-8">
                <span className={cn('text-secondary text-[52px] leading-none', useCase.iconClass)} aria-hidden />
                <div className="flex-1 space-y-3">
                  <h3 className="text-heading-6 md:text-heading-5">
                    <Link href={useCase.href}>{useCase.title}</Link>
                  </h3>
                  <p className="text-tagline-1 max-w-none">{useCase.description}</p>
                </div>
                <div>
                  <Link href={useCase.href} className="inline-block" aria-label={`Read more about ${useCase.title}`}>
                    <ButtonPrimaryV2 text="Read more" />
                  </Link>
                </div>
              </article>
            </RevealAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesUseCases;
