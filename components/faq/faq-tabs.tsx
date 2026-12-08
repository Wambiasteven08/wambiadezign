'use client';

import CardAccordion from '@/components/shared/card-accordion';
import { faqTabs } from '@/data/faq-tabs';
import { useTabIndicator } from '@/hooks/useTabIndicator';
import { cn } from '@/utils/cn';
import { useRef, useState } from 'react';

const FaqTabs = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabListRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const barStyle = useTabIndicator(activeIndex, tabRefs, tabListRef);

  const activeTab = faqTabs[activeIndex];

  return (
    <div className="py-[70px]">
      <div
        role="tablist"
        className="border-stroke-2 relative hidden items-center justify-center border-b md:flex"
        ref={tabListRef}
      >
        <div
          className="bg-primary-500 absolute bottom-[-1px] z-[1] h-[2px] transition-all duration-300 ease-in-out"
          style={{ width: `${barStyle.width}px`, left: `${barStyle.left}px` }}
        />
        {faqTabs.map((tab, index) => (
          <button
            key={tab.label}
            type="button"
            role="tab"
            aria-selected={index === activeIndex}
            data-state={index === activeIndex ? 'selected' : undefined}
            onClick={() => setActiveIndex(index)}
            ref={(node) => {
              tabRefs.current[index] = node;
            }}
            className="text-secondary/60 data-[state=selected]:text-secondary -mb-px cursor-pointer px-10 py-3 focus-visible:outline-0"
          >
            <span className="text-tagline-1 font-medium">{tab.label}</span>
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-4 md:hidden">
        {faqTabs.map((tab, index) => (
          <button
            key={tab.label}
            type="button"
            data-mobile-active={index === activeIndex ? 'true' : undefined}
            onClick={() => setActiveIndex(index)}
            className={cn(
              'text-tagline-2 border-stroke-2 text-secondary/60 col-span-6 min-w-16 rounded-full border px-3.5 py-2 font-medium text-nowrap transition-all duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]',
              'data-[mobile-active=true]:bg-primary-500 data-[mobile-active=true]:scale-[1.05] data-[mobile-active=true]:text-white'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="pt-14">
        <CardAccordion key={activeIndex} items={activeTab.items} />
      </div>
    </div>
  );
};

export default FaqTabs;
