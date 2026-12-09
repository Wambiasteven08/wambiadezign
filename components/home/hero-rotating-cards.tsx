'use client';

import HeroCard from '@/components/shared/ui/card/hero-card';
import { heroCards } from '@/data/hero-cards';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { useRef } from 'react';

gsap.registerPlugin(useGSAP);

const CARD_GAP_OFFSET = 220;
const CARD_SCALE = 0.82;

const HeroRotatingCards = () => {
  const wheelRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      const wheel = wheelRef.current;
      const cards = cardsRef.current.filter((card): card is HTMLDivElement => card !== null);
      if (!wheel || !cards.length) return;

      const slice = 360 / cards.length;
      const DEG2RAD = Math.PI / 180;

      const setup = () => {
        const radius = wheel.offsetWidth / 2;
        const center = radius;
        const cardHeight = cards[0]?.offsetHeight || 0;
        const adjustedRadius = Math.max(radius - cardHeight / 2 + CARD_GAP_OFFSET, 0);

        gsap.set(cards, {
          x: (i) => center + adjustedRadius * Math.sin(i * slice * DEG2RAD),
          y: (i) => center - adjustedRadius * Math.cos(i * slice * DEG2RAD),
          rotation: (i) => i * slice,
          scale: CARD_SCALE,
          xPercent: -50,
          yPercent: -50,
        });
      };

      setup();
      const observer = new ResizeObserver(setup);
      observer.observe(wheel);

      const spin = gsap.to(wheel, {
        rotation: -360,
        ease: 'none',
        duration: Math.max(cards.length * 4, 16),
        repeat: -1,
      });

      return () => {
        observer.disconnect();
        spin.kill();
      };
    },
    { scope: wheelRef }
  );

  return (
    <div className="relative h-[520px] w-full overflow-hidden [mask-image:linear-gradient(to_bottom,black_65%,transparent)] sm:h-[600px] md:h-[680px] xl:h-[740px]">
      <div
        ref={wheelRef}
        className="absolute top-[calc(min(150vw,1000px)+270px)] left-1/2 flex h-[300vw] max-h-500 w-[300vw] max-w-500 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
      >
        {heroCards.map((card, index) => (
          <HeroCard
            key={`${card.title}-${index}`}
            ref={(el) => {
              cardsRef.current[index] = el;
            }}
            title={card.title}
            icon={card.icon}
            image={card.image}
            imageAlt={card.imageAlt}
            priority={index <= 1}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroRotatingCards;
