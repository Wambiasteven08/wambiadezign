'use client';

import RevealAnimation from '@/components/animation/reveal-animation';
import Badge from '@/components/shared/ui/badge/badge';
import { reviews } from '@/data/reviews';
import Image from 'next/image';
import FastMarquee from 'react-fast-marquee';

const Reviews = () => {
  return (
    <section className="overflow-hidden bg-background-3 py-12 md:py-20 lg:py-28">
      <div className="main-container">
        <div className="mx-auto mb-10 max-w-[804px] space-y-5 text-center md:mb-8 lg:mb-14">
          <RevealAnimation delay={0.1}>
            <div className="flex items-center justify-center">
              <Badge text="Reviews" />
            </div>
          </RevealAnimation>
          <div className="space-y-3">
            <RevealAnimation delay={0.2}>
              <h2>What our clients say about working with Wambia Dezign</h2>
            </RevealAnimation>
            <RevealAnimation delay={0.3}>
              <p>
                Real feedback from brands we&apos;ve helped — from first brief to launch and the
                results that followed. Strategy, design, and delivery they could count on.
              </p>
            </RevealAnimation>
          </div>
        </div>
      </div>
      <div className="relative">
        <div
          className="pointer-events-none absolute top-0 left-0 z-10 h-full w-12 bg-linear-to-r from-background-3 to-transparent md:w-20 lg:w-28 xl:w-40"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-0 right-0 z-10 h-full w-12 bg-linear-to-l from-background-3 to-transparent md:w-20 lg:w-28 xl:w-40"
          aria-hidden="true"
        />
        <RevealAnimation delay={0.4}>
          <div>
            <FastMarquee autoFill speed={40} gradient={false}>
              <div className="flex items-center gap-8 pl-8">
                {reviews.map((review) => (
                  <div
                    key={review.name}
                    className="hover:shadow-1 w-full max-w-[358px] min-w-[358px] shrink-0 rounded-[20px] bg-background-1/90 p-8 transition-colors duration-300 ease-linear hover:bg-surface"
                  >
                    <p className="line-clamp-4 text-wrap">{review.quote}</p>
                    <div className="my-8 h-px w-full bg-stroke-4" />
                    <div className="flex items-center gap-3">
                      <figure className="size-12 overflow-hidden rounded-full">
                        <Image
                          src={review.avatar}
                          alt="avatar"
                          className="h-full w-full bg-linear-[156deg,#83E7EE_2.92%,#C6F56F_91%]"
                        />
                      </figure>
                      <div>
                        <h3 className="text-tagline-1 font-medium text-secondary">{review.name}</h3>
                        <p className="text-tagline-2 font-normal text-secondary/60">
                          {review.role}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </FastMarquee>
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
};

export default Reviews;
