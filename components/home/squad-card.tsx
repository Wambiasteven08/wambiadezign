import { XIcon } from '@/components/shared/icons';
import type { TeamDetail } from '@/interface';
import { cn } from '@/utils/cn';
import Image from 'next/image';
import Link from 'next/link';
import { forwardRef } from 'react';

interface SquadCardProps {
  member: TeamDetail;
  variant?: 'desktop' | 'mobile';
  className?: string;
}

const SquadCard = forwardRef<HTMLDivElement, SquadCardProps>(function SquadCard(
  { member, variant = 'desktop', className },
  ref
) {
  const href = `/team/${member.slug}`;
  const image = member.cardImage ?? member.image;
  const social = member.social ?? 'https://x.com';
  const isDesktop = variant === 'desktop';

  return (
    <div
      ref={ref}
      data-squad-card
      className={cn(
        'space-y-5 rounded-xl bg-surface px-2 pt-2 pb-6 will-change-transform',
        isDesktop ? 'h-[414px] w-[330px]' : 'w-full max-w-[330px]',
        className
      )}
    >
      <figure
        className={cn(
          'relative overflow-hidden rounded-md',
          isDesktop ? 'h-[306px] w-[315px]' : 'aspect-[315/306] w-full'
        )}
      >
        <Link href={href}>
          <Image
            src={image}
            alt={member.name}
            fill
            sizes="330px"
            className="size-full object-cover"
          />
        </Link>
      </figure>
      <div className="space-y-1 px-3">
        <div className="flex items-center justify-between">
          <Link href={href}>
            <h3 className="text-heading-6">{member.name}</h3>
          </Link>
          <span className="bg-background-3 size-9 rounded-full p-1.5">
            <a href={social} target="_blank" rel="noreferrer">
              <XIcon className="size-6 stroke-[#13193A]" />
            </a>
          </span>
        </div>
        <Link href={href}>
          <p>{member.role}</p>
        </Link>
      </div>
    </div>
  );
});

export default SquadCard;
