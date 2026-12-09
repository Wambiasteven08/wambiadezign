'use client';

import RevealAnimation from '@/components/animation/reveal-animation';
import { marqueeLogos } from '@/data/marquee-logos';
import Image from 'next/image';
import FastMarquee from 'react-fast-marquee';

const Marquee = () => {
  return (
    <RevealAnimation delay={0.5} direction="right">
      <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_2.5rem,black_calc(100%-2.5rem),transparent)]">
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
