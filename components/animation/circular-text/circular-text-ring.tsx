'use client';

import { cn } from '@/utils/cn';
import type { ReactNode } from 'react';
import { useCircularText } from './circular-text';

interface CircularTextRingProps {
  children: ReactNode;
  className?: string;
}

const CircularTextRing = ({ children, className }: CircularTextRingProps) => {
  const { registerRing } = useCircularText();

  return (
    <span
      ref={registerRing}
      data-circular-text-ring
      className={cn('pointer-events-none absolute inset-0 p-6', className)}
      aria-hidden="true"
    >
      {children}
    </span>
  );
};

export default CircularTextRing;
