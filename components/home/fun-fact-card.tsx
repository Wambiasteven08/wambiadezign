import CounterNumberOnScroll from '@/components/animation/counter-number-on-scroll';
import { cn } from '@/utils/cn';
import Image, { type StaticImageData } from 'next/image';

interface FunFactCardProps {
  value: number;
  suffix: string;
  label: string;
  className?: string;
  accent?: boolean;
  media?: StaticImageData;
}

const FunFactCard = ({ value, suffix, label, className, accent, media }: FunFactCardProps) => {
  return (
    <div
      className={cn(
        'flex flex-col items-start justify-between overflow-hidden rounded-xl p-8',
        className
      )}
    >
      {media && (
        <figure className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Image src={media} alt="" fill className="size-full object-cover" />
        </figure>
      )}
      <h3
        className={cn(
          'text-heading-4',
          accent ? 'text-accent' : 'text-secondary',
          media && 'relative z-1'
        )}
      >
        <CounterNumberOnScroll value={value} />
        {suffix}
      </h3>
      <p
        className={cn(
          'text-tagline-1 text-background-14/60 w-full text-right',
          media && 'relative z-1'
        )}
      >
        {label}
      </p>
    </div>
  );
};

export default FunFactCard;
