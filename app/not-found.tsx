import RevealAnimation from '@/components/animation/reveal-animation';
import TextReveal from '@/components/animation/text-reveal';
import ButtonPrimary from '@/components/shared/ui/button/button-primary';
import notFoundBg from '@/public/images/ns-img-373.jpg';
import Image from 'next/image';
import Link from 'next/link';

const NotFound = () => {
  return (
    <section className="bg-background-13 pt-20 md:pt-25 lg:pt-39">
      <div className="main-container">
        <RevealAnimation delay={0.1}>
          <div className="relative w-full overflow-hidden rounded-2xl p-8">
            <Image
              src={notFoundBg}
              alt=""
              fill
              priority
              sizes="(min-width: 1280px) 1200px, calc(100vw - 32px)"
              className="object-cover"
            />
            <div className="relative z-10 flex flex-col items-center gap-14 rounded-xl bg-surface/5 px-8 py-20 backdrop-blur-[60px] md:gap-16 md:px-20 md:py-28 lg:px-39 lg:py-39">
              <div className="flex flex-col items-center gap-4 text-center">
                <TextReveal delay={0.2}>
                  <h2 className="text-secondary/90 text-[100px] leading-[1.2] md:text-[150px] lg:text-[175px] xl:text-[200px]">
                    404
                  </h2>
                </TextReveal>

                <div className="flex flex-col items-center gap-3">
                  <TextReveal delay={0.3}>
                    <h3>
                      Oops! Page <br />
                      <span className="font-instrument-serif text-secondary/40 italic">
                        not found
                      </span>
                    </h3>
                  </TextReveal>
                  <TextReveal delay={0.4}>
                    <p className="text-tagline-1 text-secondary/60 max-w-105 text-center">
                      The page does not exist or was moved. Use the button below to get back to the
                      homepage.
                    </p>
                  </TextReveal>
                </div>
              </div>

              <RevealAnimation delay={0.5}>
                <Link href="/" className="inline-flex w-full md:w-auto">
                  <ButtonPrimary text="Go back home" className="w-full md:w-auto" />
                </Link>
              </RevealAnimation>
            </div>
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
};

export default NotFound;
