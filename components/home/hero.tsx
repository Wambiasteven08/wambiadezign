import RevealAnimation from '@/components/animation/reveal-animation';
import { TextReveal } from '@/components/animation/text-reveal';
import HeroRotatingCards from '@/components/home/hero-rotating-cards';
import Marquee from '@/components/home/marquee';
import ButtonPrimary from '@/components/shared/ui/button/button-primary';
import ButtonWhite from '@/components/shared/ui/button/button-white';
import Link from 'next/link';

const Hero = () => {
  return (
    <section className="pt-36 md:pt-44 lg:pt-52">
      <div className="main-container">
        {/* Headline, supporting text and CTAs */}
        <div className="mx-auto flex max-w-[880px] flex-col items-center text-center">
          <TextReveal delay={0.1}>
            <h1 className="mx-auto">It&apos;s a Creative Journey.</h1>
          </TextReveal>
          <TextReveal delay={0.2}>
            <p className="text-tagline-1 md:text-heading-6 mx-auto mt-6 max-w-[620px] font-normal">
              We bring ideas to life through thoughtful design, creative thinking and digital
              experiences.
            </p>
          </TextReveal>

          <RevealAnimation delay={0.3}>
            <div className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5 md:mt-12">
              <Link href="/projects" className="inline-flex w-auto max-w-full sm:w-auto">
                <ButtonPrimary text="Explore Our Work" className="w-full" />
              </Link>
              <Link href="/contact" className="inline-flex w-auto max-w-full sm:w-auto">
                <ButtonWhite text="Let's Talk" className="w-full" />
              </Link>
            </div>
          </RevealAnimation>
        </div>

        {/* Client logos */}
        <div className="mx-auto mt-20 max-w-[1040px] md:mt-24">
          <RevealAnimation delay={0.4}>
            <p className="text-tagline-3 mx-auto mb-6 text-center text-secondary/50">
              Trusted by brands we&apos;ve worked with
            </p>
          </RevealAnimation>
          <Marquee />
        </div>
      </div>

      <RevealAnimation delay={0.5}>
        <div className="relative mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6rem,black_calc(100%-6rem),transparent)] md:mt-14">
          <HeroRotatingCards />
        </div>
      </RevealAnimation>
    </section>
  );
};

export default Hero;
