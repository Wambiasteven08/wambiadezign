'use client';

import { gsap } from 'gsap';
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
import { useLenis } from 'lenis/react';
import { INTRO_STORAGE_KEY } from '@/utils/intro';
import { useEffect, useRef, useState } from 'react';

gsap.registerPlugin(MorphSVGPlugin);

/* Wambia Dezign icon (800 × 800 artboard) */
const ICON_PATH =
  'M784.53,193.57c-3.23-60.24-11.1-99.34-32.95-134.63C727.15,19.5,690.92,8.93,649.94,29.79 c-36.14,18.38-62.52,47.77-86.7,79.16c-51.18,66.39-81.98,143.66-115.94,219.24c-28.91,64.32-62.39,125.94-110.58,178.38 c-17.92,19.48-18.31,19.7-27.61-5.69c-32.36-88.35-57.64-178.79-78.06-270.6c-13.59-61.05-28.34-121.86-62.92-175.12 C149.51,26.54,125.28,2.11,87.4,6.69c-39.86,4.84-54.87,35.92-64.43,70.24c-1.89,6.81-2.84,13.92-3.8,20.95 C9.8,165.23,18.57,231.84,30.2,297.86c15.76,89.41,32.58,178.88,72.04,261.76c34.27,71.97,94.18,97.76,168.29,70.87 c21.7-7.87,28.95-0.68,37.39,16.91c21.37,44.47,48.91,84.66,87.36,116.62c41.24,34.29,84.99,39.11,131.86,14.05 c44.67-23.9,75.87-61.6,102.69-102.84c69.84-107.41,110.27-226.61,136.85-351.01C777.25,274.78,786.44,225.07,784.53,193.57z M250.54,576.17c-35.24,14.53-68.81,3.56-91.36-32.12c-26.23-41.42-37.68-88.4-46.45-135.73c-9.17-49.57-15.61-99.65-18.27-159.65 c-2.13-31.52-0.33-72.44,3.65-113.26c0.64-6.71-0.86-15.87,8.44-17.37c8.51-1.36,11.94,6.97,15.13,12.88 c24.8,46.1,40.23,95.89,56.15,145.44c29.15,90.86,53.2,183.32,85.98,273.02C269.3,564.43,263.6,570.81,250.54,576.17z M669.46,392.32c-24.71,83.43-55.38,164.48-106.86,235.93c-15.37,21.32-32.93,40.58-55.84,53.77 c-34.65,19.94-70.66,16.07-100.79-10.22c-23.54-20.53-39.44-47-55.14-73.51c-4.81-8.13-5.3-15.59,2.99-23.06 c83.49-75.43,129.88-175.28,179.89-272.88c28.12-54.87,60.02-107.46,103.32-152.15c5.47-5.65,10.82-11.61,17.02-16.4 c23.43-18.05,42.87-10.42,46.83,18.42c1.38,10.13,1.12,20.47,1.63,30.71C704,254.64,689.67,324.13,669.46,392.32z';

/* Infinity loop (lemniscate of Bernoulli) centred on the same artboard */
const buildInfinityPath = () => {
  const steps = 160;
  const a = 320;
  const cx = 400;
  const cy = 400;
  const points: string[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const t = (i / steps) * Math.PI * 2;
    const d = 1 + Math.sin(t) ** 2;
    const x = cx + (a * Math.cos(t)) / d;
    const y = cy + (a * Math.sin(t) * Math.cos(t)) / d;
    points.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`);
  }
  return `${points.join(' ')} Z`;
};
const INFINITY_PATH = buildInfinityPath();

const IntroLoader = () => {
  const [done, setDone] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const shapeRef = useRef<SVGPathElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const lenis = useLenis();

  useEffect(() => {
    let seen = false;
    try {
      seen =
        !!sessionStorage.getItem(INTRO_STORAGE_KEY) ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch {
      seen = false;
    }
    if (seen) {
      setDone(true);
      return;
    }

    const shape = shapeRef.current;
    const overlay = overlayRef.current;
    const svg = svgRef.current;
    if (!shape || !overlay || !svg) return;

    document.documentElement.style.overflow = 'hidden';
    const length = shape.getTotalLength();

    const finish = () => {
      try {
        sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
      } catch {
        /* ignore */
      }
      document.documentElement.style.overflow = '';
      setDone(true);
    };

    const tl = gsap.timeline({ delay: 0.25, onComplete: finish });
    tlRef.current = tl;

    gsap.set(shape, {
      strokeDasharray: length,
      strokeDashoffset: length,
      strokeWidth: 64,
      fillOpacity: 0,
    });

    tl
      // 1. The infinity band draws itself
      .to(shape, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut' })
      .set(shape, { strokeDasharray: 'none' })
      // 2. A quiet breath, then it morphs into the icon
      .to(svg, { scale: 1.04, duration: 0.35, ease: 'sine.inOut', yoyo: true, repeat: 1 })
      .to(shape, { morphSVG: ICON_PATH, duration: 1.2, ease: 'power3.inOut' }, '>-0.1')
      .to(shape, { strokeWidth: 0, fillOpacity: 1, duration: 0.6, ease: 'power2.out' }, '<0.6')
      // 3. Hold, then reveal the site
      .to({}, { duration: 0.45 })
      .to(svg, { scale: 0.88, duration: 0.6, ease: 'power2.in' })
      .to(overlay, { autoAlpha: 0, duration: 0.6, ease: 'power2.inOut' }, '<0.1');

    return () => {
      tl.kill();
      document.documentElement.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    if (!lenis) return;
    if (done) lenis.start();
    else lenis.stop();
  }, [lenis, done]);

  if (done) return null;

  const skip = () => tlRef.current?.progress(1);

  return (
    <div
      id="wd-intro"
      ref={overlayRef}
      role="presentation"
      onClick={skip}
      className="fixed inset-0 z-[200] flex cursor-pointer items-center justify-center bg-black"
    >
      <svg
        ref={svgRef}
        viewBox="0 0 800 800"
        className="size-24 overflow-visible md:size-28"
        aria-label="Wambia Dezign"
        role="img"
      >
        <path
          ref={shapeRef}
          d={INFINITY_PATH}
          fill="#F5F5F5"
          fillOpacity={0}
          stroke="#F5F5F5"
          strokeWidth={64}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

export default IntroLoader;
