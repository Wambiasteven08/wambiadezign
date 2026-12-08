'use client';

import RevealAnimation from '@/components/animation/reveal-animation';
import SquadCard from '@/components/home/squad-card';
import type { TeamDetail } from '@/interface';
import { cn } from '@/utils/cn';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef } from 'react';

gsap.registerPlugin(useGSAP);

interface SquadCardsProps {
  members: TeamDetail[];
}

const SquadCards = ({ members }: SquadCardsProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wrapperRefs = useRef<(HTMLDivElement | null)[]>([]);
  const canHoverRef = useRef(false);

  useGSAP(
    () => {
      canHoverRef.current = !('ontouchstart' in window);
    },
    { scope: rootRef }
  );

  const handleEnter = (index: number) => {
    if (!canHoverRef.current) return;

    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      if (idx === index) {
        const wrapper = wrapperRefs.current[idx];
        if (wrapper) gsap.set(wrapper, { zIndex: 20 });
        gsap.to(card, {
          scale: 1,
          filter: 'blur(0px)',
          duration: 0.9,
          ease: 'power2.out',
          overwrite: 'auto',
        });
        return;
      }
      gsap.to(card, {
        scale: 0.96,
        filter: 'blur(3px)',
        duration: 0.9,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    });
  };

  const handleLeave = () => {
    if (!canHoverRef.current) return;

    wrapperRefs.current.forEach((wrapper) => {
      if (wrapper) gsap.set(wrapper, { clearProps: 'zIndex' });
    });

    const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[];
    gsap.to(cards, {
      scale: 1,
      opacity: 1,
      filter: 'blur(0px)',
      duration: 0.55,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  return (
    <div ref={rootRef} className="relative hidden h-[850px] overflow-hidden lg:block xl:h-[670px]">
      {members.map((member, index) => (
        <div
          key={member.slug}
          ref={(node) => {
            wrapperRefs.current[index] = node;
          }}
          className={cn('absolute', member.position)}
          onMouseEnter={() => handleEnter(index)}
          onMouseLeave={handleLeave}
        >
          <RevealAnimation
            delay={0.1 * (index + 1)}
            direction={member.direction}
            duration={0.9}
            offset={80}
          >
            <SquadCard
              member={member}
              ref={(node) => {
                cardRefs.current[index] = node;
              }}
            />
          </RevealAnimation>
        </div>
      ))}
    </div>
  );
};

export default SquadCards;
