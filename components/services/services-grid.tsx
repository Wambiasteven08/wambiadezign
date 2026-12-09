import RevealAnimation from '@/components/animation/reveal-animation';
import Badge from '@/components/shared/ui/badge/badge';
import ServiceCard from '@/components/shared/ui/card/service-card';
import type { ServiceDetail } from '@/interface';
import getMarkDownData from '@/utils/getMarkDownData';

// Services come from the dashboard (Pages CMS): "Services"
const serviceCards = getMarkDownData<ServiceDetail>('data/services', false, 'order')
  .filter((service) => service.showInGrid !== false && !service.integrationOrder)
  .map((service) => ({
    icon: service.iconClass ?? 'ns-shape-2',
    title: service.title,
    description: service.description,
    href: `/services/${service.slug}`,
  }));

const ServicesGrid = () => {
  return (
    <section className="pt-14 pb-14 md:pt-16 md:pb-16 lg:pt-[120px] lg:pb-[120px] xl:pt-[160px] xl:pb-[160px]">
      <div className="main-container">
        <div className="mb-[70px] space-y-3 text-center">
          <RevealAnimation delay={0.2}>
            <div className="flex items-center justify-center">
              <Badge text="Our services" />
            </div>
          </RevealAnimation>
          <RevealAnimation delay={0.3}>
            <h2 className="mx-auto max-w-[600px] xl:max-w-[878px]">
              Full-service digital solutions built to grow your brand.
            </h2>
          </RevealAnimation>
          <RevealAnimation delay={0.4}>
            <p className="mx-auto max-w-[500px] xl:max-w-[700px]">
              From first impression to final conversion, Wambia Dezign helps ambitious brands design, build,
              and market digital experiences that drive real results.
            </p>
          </RevealAnimation>
        </div>
        <div className="grid grid-cols-12 gap-y-12 md:gap-14 lg:gap-[72px]">
          {serviceCards.map((service, index) => (
            <RevealAnimation
              key={service.title}
              delay={0.5 + index * 0.1}
              asChild={false}
              className="col-span-12 md:col-span-6 lg:col-span-4"
            >
              <ServiceCard
                icon={service.icon}
                title={service.title}
                description={service.description}
                href={service.href}
              />
            </RevealAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
