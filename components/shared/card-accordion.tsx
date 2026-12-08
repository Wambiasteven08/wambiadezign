'use client';

import type { FaqItem } from '@/interface';
import { cn } from '@/utils/cn';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { SplitText } from 'gsap/SplitText';
import { useRef, useState } from 'react';

gsap.registerPlugin(CustomEase, SplitText, useGSAP);
if (!CustomEase.get('faq-ease')) {
  CustomEase.create('faq-ease', '0.625, 0.05, 0, 1');
}

interface CardAccordionProps {
  items: FaqItem[];
  className?: string;
}

const CardAccordion = ({ items, className }: CardAccordionProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);
  const splitRefs = useRef<(SplitText | null)[]>([]);
  const firstRunRef = useRef(true);

  useGSAP(
    () => {
      const isFirst = firstRunRef.current;
      firstRunRef.current = false;

      const revealText = (index: number, animate: boolean) => {
        const text = textRefs.current[index];
        if (!text) return;
        splitRefs.current[index]?.revert();
        const split = SplitText.create(text, {
          type: 'lines',
          mask: 'lines',
          linesClass: 'line',
        });
        splitRefs.current[index] = split;
        if (animate) {
          gsap.fromTo(
            split.lines,
            { yPercent: 110 },
            { yPercent: 0, duration: 0.65, stagger: 0.06, ease: 'power3.out' }
          );
        } else {
          gsap.set(split.lines, { yPercent: 0 });
        }
      };

      const hideText = (index: number) => {
        const split = splitRefs.current[index];
        if (split) gsap.set(split.lines, { yPercent: 110 });
      };

      items.forEach((_, index) => {
        const content = contentRefs.current[index];
        if (!content) return;
        const open = index === openIndex;

        if (open) {
          revealText(index, !isFirst);
          if (isFirst) {
            content.style.height = 'auto';
          } else {
            gsap.set(content, { height: 'auto' });
            const target = content.offsetHeight;
            hideText(index);
            gsap.fromTo(
              content,
              { height: 0 },
              {
                height: target,
                duration: 0.6,
                ease: 'faq-ease',
                onComplete: () => {
                  content.style.height = 'auto';
                },
              }
            );
            revealText(index, true);
          }
        } else if (isFirst) {
          content.style.height = '0px';
        } else {
          hideText(index);
          gsap.to(content, { height: 0, duration: 0.6, ease: 'faq-ease' });
        }
      });

      return () => {
        splitRefs.current.forEach((split) => split?.revert());
      };
    },
    { scope: rootRef, dependencies: [openIndex] }
  );

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div ref={rootRef} className={cn('mx-auto max-w-[850px] space-y-4', className)}>
      {items.map((item, index) => {
        const open = index === openIndex;

        return (
          <div
            key={item.question}
            data-expend={open ? 'true' : undefined}
            className="group/faq rounded-[20px] border border-transparent bg-background-1 px-6 transition-[border-color] duration-300 data-[expend=true]:border-stroke-2 sm:px-8"
          >
            <h3 className="w-full">
              <button
                type="button"
                onClick={() => toggle(index)}
                aria-expanded={open}
                data-expend={open ? 'true' : undefined}
                className="flex w-full cursor-pointer items-center justify-between gap-4 pt-6 pb-6 text-left text-secondary transition-all duration-500 ease-out data-[expend=true]:pb-4 sm:pt-8 sm:pb-8"
              >
                <span className="text-tagline-1 flex-1 text-left font-normal sm:text-heading-6">
                  {item.question}
                </span>
                <span
                  data-expend={open ? 'true' : undefined}
                  className="flex size-7 shrink-0 items-center justify-center rounded border border-stroke-3 transition-all duration-500 data-[expend=true]:border-transparent data-[expend=true]:bg-surface data-[expend=true]:shadow-[0_8px_6px_rgba(0,0,0,0.16)]"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="size-4 stroke-secondary transition-transform duration-500 group-data-[expend=true]/faq:rotate-180"
                  >
                    <path d="M13 6L8 11L3 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </button>
            </h3>
            <div
              ref={(node) => {
                contentRefs.current[index] = node;
              }}
              className="h-0 overflow-hidden"
            >
              <div
                ref={(node) => {
                  textRefs.current[index] = node;
                }}
                className="border-t border-t-stroke-2 pt-6 pb-8 text-secondary/60"
              >
                {item.answer}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CardAccordion;
