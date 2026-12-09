'use client';

import RevealAnimation from '@/components/animation/reveal-animation';
import { marqueeLogos } from '@/data/marquee-logos';
import FastMarquee from 'react-fast-marquee';

const Marquee = () => {
  return (
    <RevealAnimation delay={0.5} direction="right">
      <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5rem,black_calc(100%-5rem),transparent)]">
        <FastMarquee autoFill speed={40} gradient={false}>
          <div className="flex w-max items-center gap-x-14 pl-14 md:gap-x-20 md:pl-20">
            {marqueeLogos.map((logo) => (
              <figure key={logo.alt} className="flex h-16 shrink-0 items-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                  src={logo.src}
                  alt={logo.alt}
                  loading="lazy"
                  style={{ height: Math.round(logo.height * 1.15) }}
                  className="w-auto brightness-0 invert opacity-70 transition-opacity duration-300 hover:opacity-100"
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
