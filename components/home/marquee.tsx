'use client';

import RevealAnimation from '@/components/animation/reveal-animation';
import { marqueeLogos } from '@/data/marquee-logos';
import Image from 'next/image';
import FastMarquee from 'react-fast-marquee';

const Marquee = () => {
  return (
    <RevealAnimation delay={0.5} direction="right">
      <div className="relative w-full overflow-hidden">
        <div className="pointer-events-none absolute top-0 left-0 z-10 h-full w-10 bg-linear-to-r from-background-13 to-transparent" />
        <div className="pointer-events-none absolute top-0 right-0 z-10 h-full w-10 bg-linear-to-l from-background-13 to-transparent" />

        <FastMarquee autoFill speed={40} gradient={false}>
          <div className="flex w-max items-center gap-x-8 pl-8">
            {marqueeLogos.map((logo) => (
              <figure key={logo.alt} className="h-8 w-25 shrink-0">
                <Image src={logo.src} alt={logo.alt} className="size-full object-contain" />
              </figure>
            ))}
          </div>
        </FastMarquee>
      </div>
    </RevealAnimation>
  );
};

export default Marquee;
