import { cn } from '@/utils/cn';
import Image, { type StaticImageData } from 'next/image';
import { forwardRef } from 'react';

interface HeroCardProps {
  title: string;
  icon: string;
  image: StaticImageData;
  imageAlt: string;
  priority?: boolean;
}

const HeroCard = forwardRef<HTMLDivElement, HeroCardProps>(function HeroCard(
  { title, icon, image, imageAlt, priority = false },
  ref
) {
  return (
    <div ref={ref} className="absolute top-0 left-0 w-88.5 cursor-pointer space-y-8 rounded-3xl bg-surface p-4">
      <div className="flex items-center justify-between">
        <h3 className="text-heading-5 text-secondary max-w-45 font-medium">{title}</h3>
        <span
          className={cn(icon, 'text-secondary size-11 shrink-0 text-[44px] leading-none')}
          aria-hidden="true"
        />
      </div>
      <figure className="h-81.25 w-full overflow-hidden rounded-2xl">
        <Image
          src={image}
          alt={imageAlt}
          className="size-full object-cover"
          priority={priority}
          loading={priority ? 'eager' : 'lazy'}
          sizes="354px"
        />
      </figure>
    </div>
  );
});

export default HeroCard;
