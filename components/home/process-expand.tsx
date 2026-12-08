'use client';

import RevealAnimation from '@/components/animation/reveal-animation';
import { processCards } from '@/data/process';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useState } from 'react';
import ProcessCard from './process-card';

const ProcessExpand = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  return (
    <RevealAnimation delay={0.3}>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:flex lg:items-center lg:justify-center">
        {processCards.map((card, index) => (
          <ProcessCard
            key={card.step}
            card={card}
            isActive={activeIndex === index}
            isDesktop={isDesktop}
            onActivate={() => setActiveIndex(index)}
          />
        ))}
      </div>
    </RevealAnimation>
  );
};

export default ProcessExpand;
