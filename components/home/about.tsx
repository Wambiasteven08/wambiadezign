import RevealAnimation from '@/components/animation/reveal-animation';
import { TextReveal } from '@/components/animation/text-reveal';
import Badge from '@/components/shared/ui/badge/badge';
import ButtonWhite from '@/components/shared/ui/button/button-white';
import Link from 'next/link';

const About = () => {
  return (
    <section className="pb-18 md:pb-28 xl:pb-39">
      <div className="main-container">
        <div className="space-y-10 lg:space-y-15">
          <RevealAnimation delay={0.2}>
            <div className="flex justify-center lg:justify-start">
              <Badge text="ABOUT US" />
            </div>
          </RevealAnimation>

          <div className="flex flex-col items-center gap-y-6 lg:flex-row lg:items-start lg:gap-x-14 lg:gap-y-0">
            <TextReveal delay={0.2}>
              <h2 className="text-center lg:w-1/2 lg:text-left">
                A little about our creative journey.
              </h2>
            </TextReveal>

            <div className="flex flex-col items-center gap-y-8 lg:w-1/2 lg:items-start lg:pt-2">
              <TextReveal delay={0.3}>
                <p className="w-full max-w-135.75 text-center lg:mx-0 lg:text-left">
                  We are an independent creative and digital studio turning ideas into meaningful
                  brands, visuals and digital experiences.
                </p>
              </TextReveal>
              <RevealAnimation delay={0.4}>
                <div className="inline-block w-auto max-w-full shrink-0 text-center lg:w-auto">
                  <Link href="/about">
                    <ButtonWhite text="Explore Our Story" className="w-full" />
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

export default About;
