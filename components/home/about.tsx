import CounterNumberOnScroll from '@/components/animation/counter-number-on-scroll';
import RevealAnimation from '@/components/animation/reveal-animation';
import { TextReveal } from '@/components/animation/text-reveal';
import Badge from '@/components/shared/ui/badge/badge';
import ButtonWhite from '@/components/shared/ui/button/button-white';
import aboutImage from '@/public/images/ns-img-09.jpg';
import trustpilotLogo from '@/public/images/ns-img-10.svg';
import Image from 'next/image';
import Link from 'next/link';

const About = () => {
  return (
    <section className="pb-18 md:pb-28 xl:pb-39">
      <div className="main-container">
        <div className="space-y-10 xl:space-y-18">
          <div className="space-y-10 lg:space-y-15 xl:space-y-28">
            <RevealAnimation delay={0.2}>
              <div>
                <Badge text="ABOUT US" />
              </div>
            </RevealAnimation>

            <div className="flex flex-col items-center justify-center gap-x-18 gap-y-5 lg:flex-row lg:items-start lg:gap-y-0">
              <TextReveal delay={0.2}>
                <h2 className="text-center lg:w-1/2 lg:text-left">
                  From vision to reality—we build what your business needs to grow
                </h2>
              </TextReveal>

              <div className="flex flex-col items-center gap-y-4 lg:w-1/2 lg:items-end xl:gap-y-14">
                <TextReveal delay={0.3}>
                  <p className="w-full max-w-123.5 text-center lg:text-right">
                    From concept to launch, we focus on creating digital products that solve real
                    problems, improve user experience, and help brands grow faster.
                  </p>
                </TextReveal>
                <RevealAnimation delay={0.4}>
                  <div className="inline-block w-[80%] shrink-0 text-center lg:w-auto lg:text-left">
                    <Link href="/about">
                      <ButtonWhite text="Learn more" className="w-full" />
                    </Link>
                  </div>
                </RevealAnimation>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-12 items-start gap-y-5 md:gap-4">
            <RevealAnimation delay={0.2} className="col-span-12 md:col-span-4">
              <div className="flex h-57.5 flex-col items-start justify-between rounded-xl bg-background-1 p-6">
                <h3 className="font-medium">
                  <CounterNumberOnScroll value={65} />+
                </h3>
                <p>Trusted partners</p>
              </div>
            </RevealAnimation>

            <RevealAnimation delay={0.3} className="col-span-12 md:col-span-4">
              <div className="flex h-57.5 flex-col items-start justify-between rounded-xl bg-background-1 p-6">
                <h3 className="font-medium">
                  <CounterNumberOnScroll value={14} />+
                </h3>
                <p>Years of experience</p>
              </div>
            </RevealAnimation>

            <RevealAnimation delay={0.4} className="col-span-12 row-span-2 h-full md:col-span-4">
              <figure className="size-full overflow-hidden rounded-xl">
                <Image src={aboutImage} alt="about-us-image" className="size-full object-cover" />
              </figure>
            </RevealAnimation>

            <RevealAnimation delay={0.4} className="col-span-12 md:col-span-4">
              <div className="flex h-57.5 flex-col items-start justify-between rounded-xl bg-background-1 p-6">
                <h3 className="font-medium">
                  <CounterNumberOnScroll value={20} />+
                </h3>
                <p>Awards won</p>
              </div>
            </RevealAnimation>

            <RevealAnimation delay={0.5} className="col-span-12 md:col-span-4">
              <div className="flex h-57.5 flex-col items-center justify-center gap-y-8 rounded-xl bg-background-1 p-6">
                <figure className="h-18.5 w-39 overflow-hidden">
                  <Image src={trustpilotLogo} alt="trustpilot-logo" className="size-full object-cover" />
                </figure>
                <p className="text-heading-6">Rated 4.5/5.0</p>
              </div>
            </RevealAnimation>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
