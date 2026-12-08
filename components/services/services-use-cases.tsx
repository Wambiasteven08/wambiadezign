import RevealAnimation from '@/components/animation/reveal-animation';
import Badge from '@/components/shared/ui/badge/badge';
import ButtonPrimaryV2 from '@/components/shared/ui/button/button-primary-v2';
import type { ServiceDetail } from '@/interface';
import { cn } from '@/utils/cn';
import getMarkDownData from '@/utils/getMarkDownData';
import Link from 'next/link';

const ServicesUseCases = () => {
  const useCases = getMarkDownData<ServiceDetail>('data/services', false, 'order').filter(
    (service) => service.showUseCases
  );

  return (
    <section className="bg-background-2 pt-[80px] pb-[80px] xl:pb-[200px]">
      <div className="main-container">
        <div className="mb-[70px] flex flex-col items-center justify-between gap-4 lg:flex-row lg:items-end lg:gap-0">
          <div className="flex-1 text-center lg:text-left">
            <div className="space-y-3">
              <RevealAnimation delay={0.1}>
                <div className="flex items-start">
                  <Badge text="Use cases" />
                </div>
              </RevealAnimation>
              <RevealAnimation delay={0.2}>
                <h2 className="max-w-[518px]">Digital solutions tailored to your industry</h2>
              </RevealAnimation>
            </div>
          </div>
          <div className="flex-1 text-center lg:text-left">
            <RevealAnimation delay={0.3}>
              <p className="mx-auto max-w-[518px] lg:mx-0">
                Every sector has unique challenges. We bring deep experience across e-commerce,
                SaaS, healthcare, and startups to deliver work that fits your market, audience, and
                growth goals.
              </p>
            </RevealAnimation>
          </div>
        </div>
        <div className="grid grid-cols-12 gap-y-14 lg:gap-8">
          {useCases.map((useCase, index) => (
            <RevealAnimation
              key={useCase.slug}
              delay={0.4 + index * 0.1}
              asChild={false}
              className="col-span-12 lg:col-span-4"
            >
              <div className="space-y-6">
                <div className="max-lg:text-center">
                  <span className={cn('text-secondary text-[52px]', useCase.iconClass)} />
                </div>
                <div className="space-y-1 text-center lg:text-left">
                  <h3 className="text-heading-5">
                    <Link href={`/services/${useCase.slug}`}>{useCase.title}</Link>
                  </h3>
                  <p className="mx-auto max-w-[337px] lg:mx-0">{useCase.description}</p>
                </div>
                <div className="text-center md:text-left">
                  <Link href={`/services/${useCase.slug}`} className="inline-block">
                    <ButtonPrimaryV2 text="Read more" />
                  </Link>
                </div>
              </div>
            </RevealAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesUseCases;
