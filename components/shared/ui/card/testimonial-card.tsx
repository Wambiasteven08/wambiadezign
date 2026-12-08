'use client';

import { StarIcon } from '@/components/shared/icons';
import type { Testimonial } from '@/interface';
import { cn } from '@/utils/cn';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { useRef } from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface TestimonialCardProps {
  testimonial: Testimonial;
  className?: string;
}

const TestimonialCard = ({ testimonial, className }: TestimonialCardProps) => {
  const { name, jobTitle, image, quoteBefore, quoteHighlight, quoteAfter } = testimonial;

  const rootRef = useRef<HTMLDivElement>(null);
  const avatarRef = useRef<HTMLImageElement>(null);
  const quoteRef = useRef<HTMLSpanElement>(null);
  const starsRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (avatarRef.current) {
        gsap.set(avatarRef.current, {
          transformOrigin: '50% 50%',
          transformPerspective: 600,
        });
      }

      if (starsRef.current) {
        gsap.set(starsRef.current, { clipPath: 'inset(0 100% 0 0)' });
        gsap.to(starsRef.current, {
          clipPath: 'inset(0 0% 0 0)',
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: { trigger: rootRef.current, start: 'top 85%', once: true },
        });
      }
    },
    { scope: rootRef }
  );

  const handleEnter = () => {
    gsap.to(rootRef.current, { y: -10, duration: 0.4, ease: 'power2.out', overwrite: 'auto' });

    if (avatarRef.current) {
      gsap.fromTo(
        avatarRef.current,
        { rotationY: 0 },
        { rotationY: 18, duration: 0.35, ease: 'power2.out', yoyo: true, repeat: 1, overwrite: 'auto' }
      );
    }

    if (quoteRef.current) {
      gsap.fromTo(
        quoteRef.current,
        { backgroundSize: '0% 2px' },
        { backgroundSize: '100% 2px', duration: 0.45, ease: 'power2.out', overwrite: 'auto' }
      );
    }
  };

  const handleLeave = () => {
    gsap.to(rootRef.current, { y: 0, duration: 0.4, ease: 'power2.out', overwrite: 'auto' });

    if (quoteRef.current) {
      gsap.to(quoteRef.current, {
        backgroundSize: '0% 2px',
        duration: 0.3,
        ease: 'power2.in',
        overwrite: 'auto',
      });
    }
  };

  return (
    <div
      ref={rootRef}
      data-testimonial-card
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className={cn(
        'flex h-[400px] w-full flex-col items-start justify-between rounded-xl bg-surface p-5 will-change-transform',
        className
      )}
    >
      <div className="flex w-full items-center gap-3">
        <div className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-background-4 p-1">
          <Image
            ref={avatarRef}
            src={image}
            alt={name}
            width={48}
            height={48}
            className="size-12 rounded object-cover"
          />
        </div>
        <div className="flex min-w-0 flex-col items-start">
          <p className="text-tagline-1 font-medium text-secondary">{name}</p>
          <p className="text-tagline-2 text-secondary/60">{jobTitle}</p>
        </div>
      </div>

      <div className="flex w-full flex-col items-start gap-6">
        <div
          ref={starsRef}
          className="flex items-center gap-1"
          aria-label="4 out of 5 stars"
        >
          <StarIcon className="size-3 fill-secondary" />
          <StarIcon className="size-3 fill-secondary" />
          <StarIcon className="size-3 fill-secondary" />
          <StarIcon className="size-3 fill-secondary" />
          <StarIcon className="size-3 fill-background-11" />
        </div>
        <p className="text-tagline-1 text-background-14/60">
          {quoteBefore}{' '}
          <span
            ref={quoteRef}
            className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-0.5 text-secondary"
          >
            {quoteHighlight}
          </span>{' '}
          {quoteAfter}
        </p>
      </div>
    </div>
  );
};

export default TestimonialCard;
