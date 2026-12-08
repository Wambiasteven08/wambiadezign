'use client';

import CounterNumberOnScroll from '@/components/animation/counter-number-on-scroll';
import type { StatCard } from '@/interface';
import { cn } from '@/utils/cn';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { useRef } from 'react';

gsap.registerPlugin(ScrollTrigger, CustomEase, useGSAP);
CustomEase.create('stat-bouncy', '0.34, 1.42, 0.64, 1');

interface StatCardsProps {
  items: StatCard[];
}

const StatCards = ({ items }: StatCardsProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[];
      if (!cards.length) return;

      gsap.set(cards, { opacity: 0, scale: 0, transformOrigin: '50% 50%' });
      gsap.to(cards, {
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: 'stat-bouncy',
        stagger: 0.08,
        overwrite: 'auto',
        scrollTrigger: { trigger: containerRef.current, start: 'top 85%', once: true },
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="-mb-6 w-full columns-1 gap-6 sm:columns-2 xl:columns-4"
    >
      {items.map((item, index) => {
        const isCounter = typeof item.value === 'number';

        return (
          <div
            key={item.logoAlt}
            ref={(node) => {
              cardRefs.current[index] = node;
            }}
            className={cn(
              'mb-6 w-full overflow-hidden rounded-xl bg-surface p-8 will-change-transform',
              item.tall
                ? 'flex h-80 flex-col items-start justify-between'
                : 'flex h-[166px] items-center justify-center'
            )}
          >
            <Image src={item.logo} alt={item.logoAlt} className="h-9 w-auto" />
            {isCounter && (
              <div className="space-y-1">
                <h3 className="text-heading-4 text-secondary">
                  <CounterNumberOnScroll
                    value={item.value as number}
                    format={
                      item.fractionDigits
                        ? {
                            minimumFractionDigits: item.fractionDigits,
                            maximumFractionDigits: item.fractionDigits,
                          }
                        : undefined
                    }
                  />
                  {item.suffix}
                </h3>
                <p className="text-tagline-1 text-background-14/60">{item.label}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default StatCards;
