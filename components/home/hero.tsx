import AvatarItem from '@/components/animation/avatar-reveal/avatar-item';
import AvatarReveal from '@/components/animation/avatar-reveal/avatar-reveal';
import CounterNumberOnScroll from '@/components/animation/counter-number-on-scroll';
import RevealAnimation from '@/components/animation/reveal-animation';
import { TextReveal } from '@/components/animation/text-reveal';
import HeroRotatingCards from '@/components/home/hero-rotating-cards';
import Marquee from '@/components/home/marquee';
import ButtonPrimary from '@/components/shared/ui/button/button-primary';
import ButtonWhite from '@/components/shared/ui/button/button-white';
import avatar1 from '@/public/images/ns-avatar-1.jpg';
import avatar2 from '@/public/images/ns-avatar-2.jpg';
import avatar3 from '@/public/images/ns-avatar-3.jpg';
import Image from 'next/image';
import Link from 'next/link';

const heroAvatars = [
  { src: avatar1, alt: 'avatar' },
  { src: avatar2, alt: 'avatar' },
  { src: avatar3, alt: 'avatar' },
];

const Hero = () => {
  return (
    <section className="pt-30 md:pt-35 lg:pt-48">
      <div className="main-container">
        <div className="flex w-full flex-col items-start justify-center gap-x-16 gap-y-10 overflow-x-clip lg:min-h-96 lg:flex-row lg:gap-y-0 xl:min-h-102.25 xl:gap-x-28">
          <div className="flex h-full w-full flex-col items-center justify-between gap-y-10 lg:w-[70%] lg:items-start lg:gap-y-0">
            <div className="space-y-4 text-center md:text-left">
              <TextReveal delay={0.1}>
                <h1>Build, launch, and grow—all from one powerful platform</h1>
              </TextReveal>
              <TextReveal delay={0.2}>
                <p>
                  No fluff, no unnecessary complexity. Just smart design and powerful functionality{' '}
                  <br className="hidden md:block" />
                  focused on one goal—helping your business grow faster and smarter.
                </p>
              </TextReveal>
            </div>

            <RevealAnimation delay={0.3} direction="left">
              <div className="flex w-full flex-col items-center justify-center gap-x-8 gap-y-4 md:flex-row md:gap-y-0 lg:items-start lg:justify-start">
                <Link href="/contact" className="inline-flex w-[80%] md:w-auto">
                  <ButtonPrimary text="Get Started" className="w-full" />
                </Link>
                <Link href="/services" className="inline-flex w-[80%] md:w-auto">
                  <ButtonWhite text="Learn more" className="w-full" />
                </Link>
              </div>
            </RevealAnimation>
          </div>

          <div className="h-full w-full lg:w-[30%]">
            <div className="flex h-full w-full flex-col items-center justify-between gap-y-15 md:gap-y-10 lg:items-start lg:gap-y-0">
              <RevealAnimation delay={0.4} direction="right">
                <div className="flex w-full flex-col items-center gap-x-20 gap-y-8 max-md:justify-between md:flex-row md:gap-y-0 lg:flex-col lg:gap-y-4">
                  <div className="relative flex w-full shrink-0 items-center gap-x-3 pb-8 md:pb-0 lg:pb-8">
                    <AvatarReveal
                      className="flex -space-x-6"
                      direction="left"
                      offset={30}
                      scale={0.5}
                      stagger={0.15}
                      markers={false}
                    >
                      {heroAvatars.map((avatar) => (
                        <AvatarItem
                          key={avatar.src.src}
                          className="size-14 overflow-hidden rounded-full ring-2 ring-surface"
                        >
                          <Image src={avatar.src} alt={avatar.alt} className="size-full object-cover" />
                        </AvatarItem>
                      ))}
                    </AvatarReveal>

                    <p className="max-w-41.75 font-medium text-secondary">
                      <CounterNumberOnScroll value={2000} />+ teams shipping faster this week.
                    </p>

                    <span className="absolute bottom-0 left-0 h-px w-full bg-stroke-3 md:hidden lg:block" />
                  </div>

                  <div className="flex w-full items-center justify-center max-md:gap-x-5 lg:w-full lg:justify-between">
                    <div className="space-y-1 lg:max-w-39">
                      <h3 className="text-heading-4 text-secondary">
                        <CounterNumberOnScroll value={95} />%
                      </h3>
                      <p>Client Satisfaction Rate</p>
                    </div>
                    <div className="space-y-1 lg:max-w-39">
                      <h3 className="text-heading-4 text-secondary">
                        <CounterNumberOnScroll value={130} />+
                      </h3>
                      <p>Client Satisfaction Rate</p>
                    </div>
                  </div>
                </div>
              </RevealAnimation>

              <Marquee />
            </div>
          </div>
        </div>
      </div>

      <RevealAnimation delay={0.5}>
        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute top-0 left-0 z-10 h-full bg-linear-to-r from-background-13 to-transparent sm:w-24" />
          <div className="pointer-events-none absolute top-0 right-0 z-10 h-full bg-linear-to-l from-background-13 to-transparent sm:w-24" />
          <div className="pointer-events-none absolute bottom-0 left-0 z-10 h-24 w-full bg-linear-to-t from-background-13 to-transparent" />

          <HeroRotatingCards />
        </div>
      </RevealAnimation>
    </section>
  );
};

export default Hero;
