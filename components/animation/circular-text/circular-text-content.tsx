'use client';

import { cn } from '@/utils/cn';
import type { ReactNode } from 'react';
import { useCircularText } from './circular-text';

interface CircularTextContentProps {
  children: ReactNode;
  className?: string;
}

const CircularTextContent = ({ children, className }: CircularTextContentProps) => {
  const { registerContent } = useCircularText();

  return (
    <span
      ref={registerContent}
      data-circular-text-content
      className={cn(
        'font-inter-tight text-tagline-3 text-secondary absolute inset-0 uppercase',
        className
      )}
    >
      {children}
    </span>
  );
};

export default CircularTextContent;
