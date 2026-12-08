'use client';

import { cn } from '@/utils/cn';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { createContext, useContext, useRef, type MouseEvent, type ReactNode } from 'react';

gsap.registerPlugin(SplitText, useGSAP);

type CircularTextContextValue = {
  registerRing: (node: HTMLSpanElement | null) => void;
  registerContent: (node: HTMLSpanElement | null) => void;
  registerIcon: (node: HTMLSpanElement | null) => void;
};

const CircularTextContext = createContext<CircularTextContextValue | null>(null);

export const useCircularText = () => {
  const context = useContext(CircularTextContext);
  if (!context) {
    throw new Error('CircularText parts must be used inside CircularText');
  }
  return context;
};

interface CircularTextProps {
  children: ReactNode;
  className?: string;
  duration?: number;
  radius?: number;
  magneticStrength?: number;
  'aria-label'?: string;
}

const CircularText = ({
  children,
  className,
  duration = 20,
  radius = 64,
  magneticStrength = 0.35,
  'aria-label': ariaLabel,
}: CircularTextProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLSpanElement | null>(null);
  const contentRef = useRef<HTMLSpanElement | null>(null);
  const iconRef = useRef<HTMLSpanElement | null>(null);

  const registerRing = (node: HTMLSpanElement | null) => {
    ringRef.current = node;
  };

  const registerContent = (node: HTMLSpanElement | null) => {
    contentRef.current = node;
  };

  const registerIcon = (node: HTMLSpanElement | null) => {
    iconRef.current = node;
  };

  const { contextSafe } = useGSAP(
    () => {
      const ring = ringRef.current;
      const content = contentRef.current;
      const icon = iconRef.current;

      if (icon) {
        gsap.set(icon, { xPercent: -50, yPercent: -50 });
      }

      if (!content || !ring) return;

      let split: SplitText | null = null;
      let spin: gsap.core.Tween | null = null;
      let cancelled = false;

      const animate = () => {
        if (cancelled || !contentRef.current || !ringRef.current) return;

        split = SplitText.create(contentRef.current, { type: 'chars', tag: 'span' });
        const chars = split.chars;
        if (!chars.length) return;

        const total = chars.length;

        gsap.set(chars, {
          position: 'absolute',
          left: '50%',
          top: '50%',
          xPercent: -50,
          yPercent: -50,
        });

        chars.forEach((char, index) => {
          const angle = (index / total) * 360;
          const rad = ((angle - 90) * Math.PI) / 180;

          gsap.set(char, {
            x: Math.cos(rad) * radius,
            y: Math.sin(rad) * radius,
            rotation: angle,
          });
        });

        spin = gsap.to(ringRef.current, {
          rotation: 360,
          duration,
          ease: 'none',
          repeat: -1,
          transformOrigin: '50% 50%',
        });
      };

      const fontsReady = document.fonts?.ready ?? Promise.resolve();
      fontsReady.then(animate);

      return () => {
        cancelled = true;
        spin?.kill();
        split?.revert();
      };
    },
    { scope: rootRef, dependencies: [duration, radius] }
  );

  const onMouseMove = contextSafe((event: MouseEvent<HTMLDivElement>) => {
    const icon = iconRef.current;
    const root = rootRef.current;
    if (!icon || !root) return;

    const rect = root.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * magneticStrength;
    const y = (event.clientY - rect.top - rect.height / 2) * magneticStrength;

    gsap.to(icon, { x, y, duration: 0.4, ease: 'power3.out' });
  });

  const onMouseLeave = contextSafe(() => {
    const icon = iconRef.current;
    if (!icon) return;

    gsap.to(icon, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' });
  });

  return (
    <CircularTextContext.Provider value={{ registerRing, registerContent, registerIcon }}>
      <div
        ref={rootRef}
        data-circular-text
        aria-label={ariaLabel}
        className={cn(
          'relative inline-flex size-40 items-center justify-center rounded-full bg-surface',
          className
        )}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
      >
        {children}
      </div>
    </CircularTextContext.Provider>
  );
};

export default CircularText;
