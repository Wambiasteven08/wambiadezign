'use client';

import type { ProcessCardData } from '@/data/process';
import { cn } from '@/utils/cn';
import Image from 'next/image';
import { useEffect, useRef } from 'react';

interface ProcessCardProps {
  card: ProcessCardData;
  isActive: boolean;
  isDesktop: boolean;
  onActivate: () => void;
}

const ProcessCard = ({ card, isActive, isDesktop, onActivate }: ProcessCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cardEl = cardRef.current;
    const contentEl = contentRef.current;
    if (!cardEl || !contentEl) return;

    const update = () => {
      if (!isDesktop || isActive) {
        const move = cardEl.offsetHeight - contentEl.offsetHeight - 50;
        contentEl.style.transform = `translateY(${move}px)`;
      } else {
        contentEl.style.transform = '';
      }
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(cardEl);
    observer.observe(contentEl);

    return () => observer.disconnect();
  }, [isActive, isDesktop]);

  const handleMouseEnter = () => {
    if (isDesktop) onActivate();
  };

  return (
    <div
      ref={cardRef}
      data-active={isActive || undefined}
      onMouseEnter={handleMouseEnter}
      className={cn(
        'border-stroke-11/25 relative h-125 w-full overflow-hidden rounded-xl border p-6 transition-all duration-800 ease-out lg:w-[28.37%] xl:h-135',
        isActive && 'lg:w-[39.53%]'
      )}
    >
      <figure
        className={cn(
          'absolute top-0 left-0 size-full opacity-100 transition-opacity duration-900 ease-out lg:opacity-0',
          isActive && 'lg:opacity-100'
        )}
      >
        <Image src={card.image} alt={card.imageAlt} className="size-full object-cover" />
      </figure>
      <div
        className={cn(
          'absolute inset-0 size-full bg-linear-to-t from-black to-transparent to-55% opacity-100 transition-opacity duration-900 ease-out lg:opacity-0',
          isActive && 'lg:opacity-100'
        )}
      />
      <div
        ref={contentRef}
        className="absolute z-30 space-y-3 transition-transform duration-900 ease-out"
      >
        <p
          className={cn(
            'text-accent transition-colors lg:text-inherit',
            isActive && 'lg:text-accent'
          )}
        >
          {card.label}
        </p>
        <h3
          className={cn(
            'font-inter-tight text-heading-6 text-accent md:text-heading-5 w-62.5 font-medium transition-all duration-500 ease-out lg:text-inherit',
            isActive && 'lg:text-accent'
          )}
        >
          {card.title}
        </h3>
      </div>
      <h3
        className={cn(
          'font-inter-tight text-heading-4 text-accent md:text-heading-3 lg:text-heading-2 absolute right-6 bottom-6 transition-colors duration-500 ease-out lg:text-inherit',
          isActive && 'lg:text-accent'
        )}
      >
        {card.step}
      </h3>
    </div>
  );
};

export default ProcessCard;
