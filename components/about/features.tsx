import CounterNumberOnScroll from '@/components/animation/counter-number-on-scroll';
import RevealAnimation from '@/components/animation/reveal-animation';
import Badge from '@/components/shared/ui/badge/badge';
import img362 from '@/public/images/ns-img-362.svg';
import img363 from '@/public/images/ns-img-363.png';
import img365 from '@/public/images/ns-img-365.png';
import img66 from '@/public/images/ns-img-66.svg';
import Image from 'next/image';

const AboutFeatures = () => {
  return (
    <section className="overflow-hidden pt-32 pb-14 sm:pt-36 md:pt-42 md:pb-16 lg:pb-[88px] xl:pt-[180px] xl:pb-[100px]">
      <div className="main-container space-y-14 md:space-y-[70px]">
        <div className="space-y-3 text-center">
          <RevealAnimation delay={0.2}>
            <div className="mb-5 flex items-center justify-center">
              <Badge text="Who we are" />
            </div>
          </RevealAnimation>
          <RevealAnimation delay={0.3}>
            <h2 className="mx-auto font-medium lg:max-w-[980px] xl:text-heading-1">
              Design-led. Strategy-driven. Built to perform.
            </h2>
          </RevealAnimation>
          <RevealAnimation delay={0.4}>
            <p className="mx-auto lg:max-w-[904px]">
              Wambia Dezign is a full-service digital agency for brands that want more than a vendor—they
              want a studio that thinks, builds, and markets with purpose. From brand strategy and
              UI/UX design to web development and digital marketing, we shape every touchpoint to
              help you grow with clarity and confidence.
            </p>
          </RevealAnimation>
        </div>

        <div className="flex flex-col-reverse items-start justify-around gap-x-4 gap-y-7 md:flex-row md:items-center lg:items-end 2xl:justify-evenly">
          <article
            aria-label="Feature supporting images"
            className="flex flex-row items-center space-y-[25px] max-md:justify-between max-md:gap-2 md:hidden md:flex-col lg:block"
          >
            <RevealAnimation delay={0.4} duration={2.8} useSpring direction="left">
              <figure className="shadow-5 max-h-[250px] max-w-[254px] overflow-hidden rounded-2xl">
                <Image
                  src={img362}
                  className="shadow-5 block size-full object-cover"
                  alt="Brand growth visualization"
                />
              </figure>
            </RevealAnimation>

            <RevealAnimation delay={0.5} duration={2.2} useSpring>
              <figure className="shadow-2 max-h-[110px] max-w-[143px] overflow-hidden rounded-2xl">
                <Image
                  src={img363}
                  className="block size-full object-cover"
                  alt="Campaign asset preview"
                />
              </figure>
            </RevealAnimation>
          </article>

          <RevealAnimation delay={0.5} direction="up">
            <figure
              aria-label="Main feature visualization"
              className="max-h-[564px] max-w-[630px]"
            >
              <Image
                src={img365}
                alt="Agency project showcase"
                className="size-full object-cover"
              />
            </figure>
          </RevealAnimation>

          <article className="space-y-[37px] max-md:w-full">
            <RevealAnimation delay={0.5} useSpring duration={2.2}>
              <figure>
                <Image src={img66} alt="Achievement badge" />
              </figure>
            </RevealAnimation>

            <RevealAnimation delay={0.4} direction="right">
              <div className="flex h-auto w-full flex-col items-start gap-1 rounded-2xl bg-card p-4 md:h-[91px] md:w-[148px]">
                <h3 className="text-tagline-2 font-normal text-accent">Client retention</h3>
                <h3 className="text-heading-5 flex items-center justify-center gap-0.5 font-normal text-ns-green">
                  <span className="flex items-center">
                    <CounterNumberOnScroll value={76} />%
                  </span>
                </h3>
              </div>
            </RevealAnimation>

            <RevealAnimation delay={0.6} direction="right">
              <div className="max-w-full min-w-full rounded-2xl bg-surface p-6 md:max-w-[288px] md:min-w-[288px]">
                <div className="text-left">
                  <span className="text-tagline-2 font-normal text-secondary">Revenue growth</span>
                  <h3 className="mt-2 mb-[30px] flex items-center text-[40px] leading-[1.2] font-normal">
                    $<CounterNumberOnScroll value={45324} />
                  </h3>
                </div>

                <div className="flex gap-3">
                  <div className="flex-1 space-y-2 rounded-xl bg-background-4 p-4 text-left">
                    <div className="text-tagline-2 flex items-center justify-start gap-2 text-secondary">
                      <span className="flex size-[18px] items-center justify-center rounded-full bg-ns-red p-1">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="8"
                          height="9"
                          viewBox="0 0 8 9"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M7.8842 4.49692C7.81538 4.42054 7.72089 4.37564 7.62101 4.37185C7.51393 4.36976 7.41095 4.41514 7.33717 4.49692L4.39555 7.59633L4.39555 0.407818C4.39277 0.18381 4.2211 0.00292873 4.0085 0C3.79589 0.00292873 3.62422 0.18381 3.62144 0.407818L3.62144 7.59633L0.679823 4.49692C0.581182 4.39007 0.435935 4.34679 0.298794 4.38337C0.161654 4.41996 0.0534544 4.53085 0.0149541 4.67428C-0.0235462 4.81771 0.0135021 4.97189 0.112143 5.07873L3.72465 8.88503C3.87798 9.03832 4.11836 9.03832 4.27169 8.88503L7.8842 5.07873C7.95828 5.00206 8 4.89724 8 4.78783C8 4.67841 7.95828 4.57359 7.8842 4.49692Z"
                            fill="#F5F5F5"
                          />
                        </svg>
                      </span>
                      Qualified leads
                    </div>
                    <div className="flex items-center text-lg leading-[1.5] font-medium">
                      $<CounterNumberOnScroll value={48000} />
                    </div>
                  </div>

                  <div className="flex-1 space-y-2 rounded-xl bg-background-4 p-4 text-left">
                    <div className="text-tagline-2 flex items-center justify-start gap-2 text-secondary">
                      <span className="flex size-[18px] items-center justify-center rounded-full bg-ns-green p-1">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="8"
                          height="9"
                          viewBox="0 0 8 9"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M7.8842 4.50308C7.81538 4.57946 7.72089 4.62436 7.62101 4.62815C7.51393 4.63024 7.41095 4.58486 7.33717 4.50308L4.39555 1.40367L4.39555 8.59218C4.39277 8.81619 4.2211 8.99707 4.0085 9C3.79589 8.99707 3.62422 8.81619 3.62144 8.59218L3.62144 1.40367L0.679823 4.50308C0.581182 4.60993 0.435935 4.65321 0.298794 4.61663C0.161654 4.58004 0.0534544 4.46915 0.0149541 4.32572C-0.0235462 4.18229 0.0135021 4.02811 0.112143 3.92127L3.72465 0.114967C3.87798 -0.0383222 4.11836 -0.0383222 4.27169 0.114967L7.8842 3.92127C7.95828 3.99794 8 4.10276 8 4.21217C8 4.32159 7.95828 4.42641 7.8842 4.50308Z"
                            fill="#F5F5F5"
                          />
                        </svg>
                      </span>
                      Active campaigns
                    </div>
                    <div className="flex items-center text-lg leading-[1.5] font-medium">
                      $<CounterNumberOnScroll value={2321} />
                    </div>
                  </div>
                </div>
              </div>
            </RevealAnimation>
          </article>
        </div>
      </div>
    </section>
  );
};

export default AboutFeatures;
