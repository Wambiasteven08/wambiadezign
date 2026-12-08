import RevealAnimation from '@/components/animation/reveal-animation';
import Badge from '@/components/shared/ui/badge/badge';
import { featureCards } from '@/data/features-cards';
import Image from 'next/image';

const Features = () => {
  return (
    <section className="overflow-hidden pt-32 pb-[100px] sm:pt-36 md:pt-42 xl:pt-[180px]">
      <div className="main-container">
        <div className="mb-14 space-y-3 text-center">
          <RevealAnimation delay={0.2}>
            <div className="flex items-center justify-center">
              <Badge text="Why Wambia Dezign" />
            </div>
          </RevealAnimation>
          <RevealAnimation delay={0.3}>
            <h2 className="mx-auto max-w-[742px]">Capabilities that move your brand forward</h2>
          </RevealAnimation>
          <RevealAnimation delay={0.4}>
            <p className="mx-auto max-w-[482px]">
              From strategy and design to development and growth — Wambia Dezign delivers the full stack of
              digital services your business needs to stand out online.
            </p>
          </RevealAnimation>
        </div>
        <div className="grid grid-cols-12 max-md:gap-y-8 md:gap-8">
          {featureCards.map((card) => (
            <RevealAnimation
              key={card.title}
              delay={card.delay}
              className="col-span-12 space-y-6 rounded-[20px] bg-background-2 p-6 md:col-span-6 lg:col-span-4"
            >
              <div>
                <figure className="w-full max-w-[360px]">
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    className="h-full w-full rounded-2xl object-cover"
                  />
                </figure>
                <div className="space-y-1">
                  <h3 className="text-heading-5">{card.title}</h3>
                  <p>{card.description}</p>
                </div>
              </div>
            </RevealAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
