import { cn } from '@/utils/cn';
import Image from 'next/image';
import type { StaticImageData } from 'next/image';

interface IntegrationIconProps {
  src: StaticImageData;
  alt: string;
  variant?: 'desktop' | 'mobile';
}

const IntegrationIcon = ({ src, alt, variant = 'desktop' }: IntegrationIconProps) => {
  const isMobile = variant === 'mobile';

  return (
    <figure
      className={cn(
        'bg-background-2 flex items-center justify-center rounded-full',
        isMobile ? 'size-14 sm:size-[75px]' : 'size-[100px] 2xl:size-[120px]'
      )}
    >
      <div
        className={cn(
          'rounded-full bg-surface',
          isMobile ? 'size-10 p-2 sm:size-[60px]' : 'size-[80px] p-6 2xl:size-[100px]'
        )}
      >
        <Image src={src} alt={alt} className="size-full" />
      </div>
    </figure>
  );
};

export default IntegrationIcon;
