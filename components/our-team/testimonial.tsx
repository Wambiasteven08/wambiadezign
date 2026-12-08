'use client';

import RevealAnimation from '@/components/animation/reveal-animation';
import Badge from '@/components/shared/ui/badge/badge';
import { teamReviews } from '@/data/team-reviews';
import trustpilot from '@/public/images/icons/trustpilot-logo.svg';
import Image from 'next/image';
import FastMarquee from 'react-fast-marquee';

const Testimonial = () => {
  return (
    <section className="bg-background-2 overflow-hidden pt-20 pb-14 md:pt-24 md:pb-16 lg:pt-[150px] lg:pb-[88px] xl:pt-[200px] xl:pb-[100px]">
      <div className="mx-auto max-w-[1440px] px-4 md:px-[67px]">
        <div className="mb-[70px] text-center">
          <RevealAnimation delay={0.1}>
            <div className="flex items-center justify-center">
              <Badge text="Reviews" />
            </div>
          </RevealAnimation>
          <RevealAnimation delay={0.2}>
            <h2 className="mb-3">
              What our clients say about
              <br className="hidden md:block" />
              working with <span className="text-primary-400 inline-block">Wambia Dezign</span>
            </h2>
          </RevealAnimation>
        </div>
      </div>

      <RevealAnimation delay={0.3} asChild={false}>
        <FastMarquee autoFill speed={40} pauseOnHover gradient={false}>
          <div className="flex items-center justify-center gap-8 py-4 pl-8">
            {teamReviews.map((review, index) => (
              <div
                key={`${review.name}-${index}`}
                className="group relative min-h-[245px] max-w-[340px] min-w-[340px] [perspective:1000px] sm:max-w-[358px] sm:min-w-[358px]"
              >
                <div className="relative h-full min-h-[245px] w-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                  {/* Front */}
                  <div className="absolute top-0 left-0 h-full w-full space-y-8 rounded-[20px] bg-surface p-8 [backface-visibility:hidden]">
                    <p className="text-secondary max-w-[297px] text-wrap">{review.quote}</p>
                    <div className="border-stroke-4 border-t" />
                    <figure className="flex items-center gap-3">
                      <Image
                        src={review.avatar}
                        className="size-11 rounded-full object-cover object-center"
                        alt={`${review.name}'s avatar`}
                      />
                      <figcaption>
                        <h3 className="text-tagline-1 font-medium">{review.name}</h3>
                        <p className="text-tagline-2">{review.jobTitle}</p>
                      </figcaption>
                    </figure>
                  </div>
                  {/* Back */}
                  <div className="bg-card absolute top-0 left-0 flex h-full min-h-[245px] w-full [transform:rotateY(180deg)] flex-col items-center justify-center space-y-2 overflow-hidden rounded-[20px] p-8 [backface-visibility:hidden]">
                    <div className="absolute -top-[185px] -left-[184px] z-10 h-full w-full -rotate-[90deg] bg-[url('/images/ns-img-501.png')] bg-contain bg-no-repeat" />
                    <h3 className="text-ns-green relative z-20 text-[64px] leading-[1.1] font-light">
                      {review.rating}
                    </h3>
                    <figure className="relative z-20 h-10 w-20">
                      <Image
                        src={trustpilot}
                        alt="Trustpilot logo"
                        className="h-full w-full object-contain"
                      />
                    </figure>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </FastMarquee>
      </RevealAnimation>
    </section>
  );
};

export default Testimonial;
