'use client';

import TestimonialRatingCard from '@/components/home/testimonial-rating-card';
import TestimonialCard from '@/components/shared/ui/card/testimonial-card';
import type { Testimonial } from '@/interface';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const colMotion = [
  { x: -90, rotation: -5, y: 28 },
  { x: 0, rotation: 0, y: 56 },
  { x: 90, rotation: 5, y: 28 },
];

const drift = [48, -28, -48];

interface TestimonialCardsProps {
  columns: Testimonial[][];
}

const TestimonialCards = ({ columns }: TestimonialCardsProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const colRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      const cols = colRefs.current.filter(Boolean) as HTMLDivElement[];
      if (!cols.length) return;

      cols.forEach((col, ci) => {
        const from = colMotion[ci] ?? colMotion[1];
        gsap.set(Array.from(col.children), {
          opacity: 0,
          x: from.x,
          y: from.y,
          rotation: from.rotation,
          willChange: 'transform, opacity',
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: { trigger: rootRef.current, start: 'top 78%', once: true },
      });

      cols.forEach((col, ci) => {
        const at = ci === 1 ? 0.18 : ci * 0.06;
        tl.to(
          Array.from(col.children),
          { opacity: 1, x: 0, y: 0, rotation: 0, duration: 0.75, ease: 'power3.out', stagger: 0.14 },
          at
        );
      });

      cols.forEach((col, ci) => {
        gsap.to(col, {
          y: drift[ci] ?? 0,
          ease: 'none',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        });
      });
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} className="grid grid-cols-12 items-center gap-6">
      {columns.map((column, ci) => (
        <div
          key={ci}
          ref={(node) => {
            colRefs.current[ci] = node;
          }}
          className="col-span-12 flex flex-col gap-6 md:col-span-6 lg:col-span-4"
        >
          <TestimonialCard testimonial={column[0]} />

          {ci === 1 && <TestimonialRatingCard />}

          {column.slice(1).map((testimonial) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} />
          ))}
        </div>
      ))}
    </div>
  );
};

export default TestimonialCards;
