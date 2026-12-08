'use client';

import RevealAnimation from '@/components/animation/reveal-animation';
import { ArrowRightIcon } from '@/components/shared/icons';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import { FocusEvent, useRef, useState } from 'react';

gsap.registerPlugin(useGSAP);

interface CardFlipProps {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: StaticImageData | string;
  imageAlt: string;
  features: string[];
  href: string;
  ctaText: string;
  delay?: number;
}

const CardFlip = ({
  number,
  title,
  subtitle,
  description,
  image,
  imageAlt,
  features,
  href,
  ctaText,
  delay = 0,
}: CardFlipProps) => {
  const frontRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const featureRefs = useRef<(HTMLLIElement | null)[]>([]);
  const canHover = useMediaQuery('(hover: hover) and (pointer: fine)');
  const [flipped, setFlipped] = useState(false);

  const getStaggerItems = () =>
    [
      numberRef.current,
      titleRef.current,
      descriptionRef.current,
      ...featureRefs.current,
      ctaRef.current,
    ].filter((item): item is HTMLElement => item !== null);

  useGSAP(() => {
    const front = frontRef.current;
    const back = backRef.current;
    if (!front || !back) return;

    gsap.set([front, back], {
      backfaceVisibility: 'hidden',
      transformStyle: 'preserve-3d',
    });
    gsap.set(front, { rotateY: 0 });
    gsap.set(back, { rotateY: 180 });
    gsap.set(getStaggerItems(), { opacity: 0, x: -24, y: 0 });
  }, []);

  useGSAP(
    () => {
      const front = frontRef.current;
      const back = backRef.current;
      const staggerItems = getStaggerItems();
      if (!front || !back) return;

      gsap.to(front, {
        rotateY: flipped ? 180 : 0,
        duration: 0.6,
        ease: 'power2.out',
        overwrite: true,
      });
      gsap.to(back, {
        rotateY: flipped ? 0 : 180,
        duration: 0.6,
        ease: 'power2.out',
        overwrite: true,
      });

      if (!staggerItems.length) return;

      if (flipped) {
        gsap.fromTo(
          staggerItems,
          { opacity: 0, x: -24 },
          {
            opacity: 1,
            x: 0,
            duration: 0.45,
            stagger: 0.08,
            delay: 0.18,
            ease: 'power2.out',
            overwrite: true,
          }
        );
        return;
      }

      gsap.to(staggerItems, {
        opacity: 0,
        x: -16,
        duration: 0.2,
        stagger: 0.03,
        ease: 'power2.in',
        overwrite: true,
      });
    },
    { dependencies: [flipped] }
  );

  const handleMouseEnter = () => {
    if (canHover) setFlipped(true);
  };

  const handleMouseLeave = () => {
    if (canHover) setFlipped(false);
  };

  const handleFocus = () => {
    if (canHover) setFlipped(true);
  };

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (canHover && !event.currentTarget.contains(event.relatedTarget)) {
      setFlipped(false);
    }
  };

  const handleClick = () => {
    if (!canHover) setFlipped((value) => !value);
  };

  return (
    <RevealAnimation delay={delay}>
      <div
        data-card-flip
        tabIndex={0}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onClick={handleClick}
        className="perspective-1000 relative h-130 w-full cursor-pointer outline-none xl:h-155"
      >
        <div className="relative h-full w-full transform-3d">
          <div
            ref={frontRef}
            data-card-flip-front
            className="absolute inset-0 flex flex-col backface-hidden"
          >
            <div className="border-stroke-11/25 space-y-6 rounded-xl rounded-b-none border border-b-0 bg-surface p-6">
              <span className="font-inter-tight text-tagline-1 text-background-14/60 font-normal">
                ({number})
              </span>
              <div className="space-y-1">
                <h3 className="font-inter-tight text-heading-5 text-secondary">{title}</h3>
                <p>{subtitle}</p>
              </div>
            </div>
            <figure className="relative min-h-0 flex-1 overflow-hidden rounded-b-xl">
              <Image
                src={image}
                alt={imageAlt}
                fill
                sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </figure>
          </div>

          <div
            ref={backRef}
            data-card-flip-back
            className="border-stroke-11/25 absolute inset-0 flex flex-col rounded-xl border bg-surface p-6 backface-hidden"
          >
            <div className="flex-1 space-y-6">
              <div className="space-y-2">
                <span
                  ref={numberRef}
                  className="font-inter-tight text-tagline-1 text-background-14/60 font-normal"
                >
                  ({number})
                </span>
                <div className="space-y-1">
                  <h3 ref={titleRef} className="font-inter-tight text-heading-5 text-secondary">
                    {title}
                  </h3>
                  <p ref={descriptionRef}>{description}</p>
                </div>
              </div>
              <ul className="space-y-2.5">
                {features.map((feature, index) => (
                  <li
                    key={feature}
                    ref={(node) => {
                      featureRefs.current[index] = node;
                    }}
                    data-card-flip-feature
                    className="text-tagline-2 text-background-14 sm:text-tagline-1 flex items-center gap-2"
                  >
                    <ArrowRightIcon className="stroke-primary-400 size-3.5 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-stroke-11/25 mt-6 border-t pt-6">
              <Link
                ref={ctaRef}
                href={href}
                className="group/link hover:bg-primary-50 flex items-center justify-between rounded-xl p-3 transition-colors"
              >
                <span className="font-inter-tight text-tagline-1 group-hover/link:text-primary-600 font-medium text-secondary transition-colors">
                  {ctaText}
                </span>
                <span className="relative size-4 overflow-hidden">
                  <ArrowRightIcon className="stroke-primary-400 ease-bouncy absolute inset-0 size-4 transition-transform duration-400 group-hover/link:translate-x-full" />
                  <ArrowRightIcon className="stroke-primary-400 ease-bouncy absolute inset-0 size-4 -translate-x-full transition-transform duration-400 group-hover/link:translate-x-0" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </RevealAnimation>
  );
};

export default CardFlip;
