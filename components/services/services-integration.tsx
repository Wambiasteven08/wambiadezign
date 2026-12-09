import RevealAnimation from '@/components/animation/reveal-animation';
import { CheckIcon } from '@/components/shared/icons';
import Badge from '@/components/shared/ui/badge/badge';
import ButtonPrimary from '@/components/shared/ui/button/button-primary';
import type { ServiceDetail } from '@/interface';
import img57 from '@/public/images/ns-img-57.png';
import img58 from '@/public/images/ns-img-58.svg';
import img59 from '@/public/images/ns-img-59.svg';
import getMarkDownData from '@/utils/getMarkDownData';
import Image from 'next/image';
import Link from 'next/link';

const ServicesIntegration = () => {
  const tools = getMarkDownData<ServiceDetail>('data/services', false, 'order')
    .filter((service) => service.showIntegration)
    .sort((a, b) => (a.integrationOrder ?? a.order ?? 0) - (b.integrationOrder ?? b.order ?? 0))
    .slice(0, 3);

  return (
    <section className="bg-background-2 overflow-hidden pt-[100px] pb-[100px] lg:pt-[200px]">
      <div className="main-container">
        <div className="grid grid-cols-1 items-center justify-center gap-y-28 sm:gap-y-10 md:gap-y-20 lg:mb-[120px] lg:grid-cols-2 lg:gap-[100px]">
          <div className="max-lg:order-0">
            <div className="relative z-10 inline-block max-lg:left-1/2 max-lg:-translate-x-1/2">
              <RevealAnimation delay={0.2} asChild={false}>
                <figure className="max-w-[358px] rounded-[20px]">
                  <Image
                    src={img57}
                    alt="about-data-integration"
                    className="size-full rounded-[20px] object-cover"
                  />
                </figure>
              </RevealAnimation>
              <RevealAnimation delay={0.3} direction="right" asChild={false}>
                <figure className="absolute -top-12 -right-14 overflow-hidden rounded-2xl max-sm:w-[200px] sm:-top-[90px] sm:-right-[200px] md:-right-[150px] md:w-[250px] lg:-right-[150px] lg:w-[260px] xl:-right-[200px] xl:w-auto">
                  <Image
                    src={img58}
                    alt="about-data-integration"
                    className="block size-full object-cover"
                  />
                </figure>
              </RevealAnimation>
              <RevealAnimation delay={0.4} direction="right" asChild={false}>
                <figure className="absolute -right-14 bottom-12 -z-10 overflow-hidden rounded-2xl max-sm:w-[130px] sm:-right-[200px] sm:bottom-[85px] md:-right-[150px] lg:-right-[150px] xl:-right-[200px]">
                  <Image
                    src={img59}
                    alt="about-data-integration"
                    className="block size-full object-cover"
                  />
                </figure>
              </RevealAnimation>
            </div>
          </div>
          <div className="pt-5 max-lg:order-1">
            <div className="mx-auto max-w-[592px] text-center lg:mx-0 lg:max-w-full lg:text-left">
              <div className="mb-8 space-y-5">
                <RevealAnimation delay={0.2}>
                  <div className="flex justify-center lg:justify-start">
                    <Badge text="Tools & tech" />
                  </div>
                </RevealAnimation>
                <div className="mb-8 space-y-3">
                  <RevealAnimation delay={0.3}>
                    <h2 className="mx-auto max-w-[592px] lg:mx-0">
                      The tools behind the creativity.
                    </h2>
                  </RevealAnimation>
                  <RevealAnimation delay={0.4}>
                    <p className="mx-auto lg:mx-0">
                      We combine industry-standard creative software, design platforms and modern
                      web technologies to bring ideas to life. Our toolkit allows us to move
                      seamlessly from concept development and visual design to digital experiences
                      and final execution.
                    </p>
                  </RevealAnimation>
                </div>
              </div>
              <ul className="mb-10 flex flex-wrap items-center justify-center gap-6 max-sm:flex-col lg:justify-start">
                {tools.map((tool, index) => (
                  <RevealAnimation key={tool.slug} delay={0.5 + index * 0.1} asChild={false}>
                    <li className="flex items-center gap-2">
                      <CheckIcon className="shrink-0" />
                      <Link
                        href={`/services/${tool.slug}`}
                        className="text-secondary text-tagline-1 font-medium"
                      >
                        {tool.title}
                      </Link>
                    </li>
                  </RevealAnimation>
                ))}
              </ul>
              <RevealAnimation delay={0.6}>
                <p className="text-heading-6 mx-auto mb-10 font-normal text-secondary lg:mx-0">
                  Technology gives us the tools. Creativity gives them direction. We bring both
                  together to create meaningful experiences.
                </p>
              </RevealAnimation>
              <RevealAnimation delay={0.7}>
                <div>
                  <Link href="/contact" className="inline-block">
                    <ButtonPrimary text="Talk to us" />
                  </Link>
                </div>
              </RevealAnimation>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesIntegration;
