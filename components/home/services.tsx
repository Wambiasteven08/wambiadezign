import RevealAnimation from '@/components/animation/reveal-animation';
import { TextReveal } from '@/components/animation/text-reveal';
import Badge from '@/components/shared/ui/badge/badge';
import ButtonPrimary from '@/components/shared/ui/button/button-primary';
import CardFlip from '@/components/shared/ui/card/card-flip';
import type { ServiceDetail } from '@/interface';
import getMarkDownData from '@/utils/getMarkDownData';
import Link from 'next/link';

const Services = () => {
  const services = getMarkDownData<ServiceDetail>('data/services', false, 'order').filter(
    (service) => service.showHomePage
  );

  return (
    <section className="space-y-10 bg-surface py-18 md:space-y-18 md:py-28 xl:py-39">
      <div className="main-container">
        <div className="space-y-5">
          <RevealAnimation delay={0.1}>
            <div>
              <Badge text="SERVICES" />
            </div>
          </RevealAnimation>
          <div className="space-y-8">
            <div className="space-y-3 text-center">
              <TextReveal delay={0.2}>
                <h2>Smart solutions for growing brands</h2>
              </TextReveal>
              <TextReveal delay={0.3}>
                <p className="mx-auto max-w-175">
                  From design to development, our services are built to simplify your journey and
                  accelerate your growth with clarity and precision.
                </p>
              </TextReveal>
            </div>
            <RevealAnimation delay={0.3}>
              <div className="flex shrink-0 items-center justify-center">
                <Link href="/services" className="w-[80%] md:w-auto">
                  <ButtonPrimary text="Get started" className="w-full" />
                </Link>
              </div>
            </RevealAnimation>
          </div>
        </div>
      </div>

      <RevealAnimation delay={0.4}>
        <div className="mx-5 grid grid-cols-12 gap-6">
          {services.map((service, index) => (
            <RevealAnimation
              key={service.slug}
              delay={0.1 * (index + 1)}
              asChild={false}
              className="col-span-12 sm:col-span-6 xl:col-span-4"
            >
              <CardFlip
                delay={0.2 + index * 0.1}
                number={String(service.order ?? index + 1).padStart(2, '0')}
                title={service.title}
                subtitle={service.subtitle ?? service.description}
                description={service.excerpt ?? service.description}
                image={service.image ?? ''}
                imageAlt={service.imageAlt ?? service.title}
                features={service.features ?? []}
                href={`/services/${service.slug}`}
                ctaText={service.ctaText ?? 'Explore service'}
              />
            </RevealAnimation>
          ))}
        </div>
      </RevealAnimation>
    </section>
  );
};

export default Services;
