'use client';

import { cn } from '@/utils/cn';
import type { ReactNode } from 'react';
import { useCircularText } from './circular-text';

interface CircularTextIconProps {
  children: ReactNode;
  className?: string;
}

const CircularTextIcon = ({ children, className }: CircularTextIconProps) => {
  const { registerIcon } = useCircularText();

  return (
    <span
      ref={registerIcon}
      data-circular-text-icon
      className={cn(
        'pointer-events-none absolute top-1/2 left-1/2 z-10 size-14 rounded-full',
        className
      )}
    >
      {children}
    </span>
  );
};

export default CircularTextIcon;
