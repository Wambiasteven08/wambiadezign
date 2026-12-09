'use client';

import RevealAnimation from '@/components/animation/reveal-animation';
import { marqueeLogos } from '@/data/marquee-logos';
import Image from 'next/image';
import FastMarquee from 'react-fast-marquee';

const Marquee = () => {
  return (
    <RevealAnimation delay={0.5} direction="right">
      <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5rem,black_calc(100%-5rem),transparent)]">
        <FastMarquee autoFill speed={40} gradient={false}>
          <div className="flex w-max items-center gap-x-14 pl-14 md:gap-x-20 md:pl-20">
            {marqueeLogos.map((logo) => (
              <figure key={logo.alt} className="flex h-16 shrink-0 items-center">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  style={{ height: Math.round(logo.height * 1.15) }}
                  className="w-auto opacity-70 transition-opacity duration-300 hover:opacity-100"
                />
              </figure>
            ))}
          </div>
        </FastMarquee>
      </div>
    </RevealAnimation>
  );
};

export default Marquee;
