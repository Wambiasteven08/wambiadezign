'use client';

import LenisScrollTo from '@/components/animation/lenis-scroll-to';
import RevealAnimation from '@/components/animation/reveal-animation';
import type { ServiceCategory } from '@/interface';
import { cn } from '@/utils/cn';
import { useLenis } from 'lenis/react';
import { type RefObject, useEffect, useRef, useState } from 'react';

const HEADER_OFFSET = 100;

interface ServiceTocProps {
  categories: ServiceCategory[];
  headingRefs: RefObject<Record<string, HTMLElement | null>>;
}

const ServiceToc = ({ categories, headingRefs }: ServiceTocProps) => {
  const [activeId, setActiveId] = useState(categories[0]?.id ?? '');
  const lockRef = useRef(false);

  const syncActive = () => {
    if (lockRef.current) return;

    let next = categories[0]?.id ?? '';

    for (const category of categories) {
      const heading = headingRefs.current[category.id];
      if (!heading) continue;
      if (heading.getBoundingClientRect().top <= HEADER_OFFSET) {
        next = category.id;
      }
    }

    setActiveId((prev) => (prev === next ? prev : next));
  };

  useLenis(syncActive, [categories]);

  useEffect(() => {
    syncActive();
    window.addEventListener('scroll', syncActive, { passive: true });
    return () => window.removeEventListener('scroll', syncActive);
  }, [categories]);

  if (!categories?.length) return null;

  return (
    <RevealAnimation
      asChild={false}
      delay={0.3}
      className="hidden w-full lg:sticky lg:top-20 lg:block lg:max-w-[449px]"
    >
      <div className="bg-background-1 w-full space-y-4 rounded-[20px] p-11">
        <h3 className="text-heading-5">Categories</h3>
        <ul className="w-full">
          {categories.map((category, index) => {
            const isActive = category.id === activeId;

            return (
              <li key={category.id}>
                <LenisScrollTo
                  href={`#${category.id}`}
                  className={cn(
                    'flex items-center justify-between py-4',
                    index !== categories.length - 1 && 'border-b-stroke-4 border-b'
                  )}
                  onClick={() => {
                    lockRef.current = true;
                    setActiveId(category.id);
                  }}
                  onComplete={() => {
                    lockRef.current = false;
                    syncActive();
                  }}
                >
                  <span
                    className={cn(
                      'text-lg leading-[27px] transition-[color,font-weight] duration-300 ease-out',
                      isActive ? 'text-secondary font-medium' : 'text-secondary/60 font-normal'
                    )}
                  >
                    {category.title}
                  </span>
                  <span
                    className={cn(
                      'transition-[opacity,transform] duration-300 ease-out',
                      isActive ? 'translate-x-0 opacity-100' : 'translate-x-1 opacity-0'
                    )}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="25"
                      viewBox="0 0 24 25"
                      fill="none"
                    >
                      <path
                        d="M10 8.5L14 12.5L10 16.5"
                        className="stroke-secondary"
                        strokeOpacity="0.6"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </LenisScrollTo>
              </li>
            );
          })}
        </ul>
      </div>
    </RevealAnimation>
  );
};

export default ServiceToc;
