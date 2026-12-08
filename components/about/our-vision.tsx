import RevealAnimation from '@/components/animation/reveal-animation';
import Badge from '@/components/shared/ui/badge/badge';
import img124 from '@/public/images/ns-img-124.png';
import img359 from '@/public/images/ns-img-359.png';
import img360 from '@/public/images/ns-img-360.png';
import img361 from '@/public/images/ns-img-361.png';
import Image from 'next/image';

const OurVision = () => {
  return (
    <section className="pt-14 pb-14 md:pt-16 md:pb-16 lg:pt-[88px] lg:pb-[88px] xl:pt-[100px] xl:pb-[100px]">
      <div className="main-container space-y-16 md:space-y-[100px]">
        <div className="space-y-3 text-center">
          <RevealAnimation delay={0.2}>
            <div className="flex items-center justify-center">
              <Badge text="Our vision" />
            </div>
          </RevealAnimation>
          <RevealAnimation delay={0.3}>
            <h2>The partner brands trust for digital growth</h2>
          </RevealAnimation>
          <RevealAnimation delay={0.4}>
            <p className="mx-auto max-w-[806px]">
              We envision a future where every brand has a digital partner they can rely on—from
              first impression to long-term performance. Wambia Dezign exists to earn that trust through
              thoughtful design, precise development, and marketing that turns attention into lasting
              business results.
            </p>
          </RevealAnimation>
        </div>

        <div className="grid grid-cols-12 gap-y-14 xl:gap-x-24">
          <div className="col-span-12 xl:col-span-8">
            <RevealAnimation delay={0.5}>
              <figure className="mx-auto overflow-hidden rounded-4xl lg:max-w-[780px] lg:min-h-[424px]">
                <Image src={img124} alt="hero image" className="block w-full" />
              </figure>
            </RevealAnimation>
          </div>
          <div className="col-span-12 xl:col-span-4">
            <div className="relative h-full w-full gap-4 max-lg:flex max-lg:justify-between max-[400px]:flex-wrap max-[400px]:justify-start">
              <RevealAnimation delay={0.6}>
                <figure className="size-[140px] overflow-hidden rounded-2xl lg:absolute lg:top-0 lg:left-11">
                  <Image
                    src={img359}
                    alt="Vision Avatar"
                    className="h-full w-full object-cover"
                  />
                </figure>
              </RevealAnimation>
              <RevealAnimation delay={0.7}>
                <figure className="size-[140px] overflow-hidden rounded-2xl lg:absolute lg:top-[41%] lg:right-[14%]">
                  <Image
                    src={img360}
                    alt="Vision Avatar"
                    className="h-full w-full object-cover"
                  />
                </figure>
              </RevealAnimation>
              <RevealAnimation delay={0.8}>
                <figure className="size-[140px] overflow-hidden rounded-2xl lg:absolute lg:-bottom-22 lg:left-96 xl:bottom-0 xl:left-0">
                  <Image
                    src={img361}
                    alt="Vision Avatar"
                    className="h-full w-full object-cover"
                  />
                </figure>
              </RevealAnimation>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurVision;
