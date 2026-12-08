'use client';

import HoverBgTransform from '@/components/shared/hover-bg-transform';
import type { MegaMenuItem } from '@/interface';
import Link from 'next/link';

interface AllPagesMenuLinkProps extends MegaMenuItem {
  onClose: () => void;
}

const AllPagesMenuLink = ({
  title,
  href,
  description,
  icon: Icon,
  onClose,
}: AllPagesMenuLinkProps) => (
  <li>
    <Link
      href={href}
      className="group relative flex items-start gap-2.5 rounded-[10px] p-3 transition-all duration-300"
      onClick={onClose}
    >
      <HoverBgTransform />
      <div className="border-stroke-1 relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border p-1">
        <Icon />
      </div>
      <div className="relative z-10 space-y-0.5">
        <p className="text-tagline-1 text-secondary font-normal">{title}</p>
        <p className="text-tagline-3 text-secondary/60 font-normal">{description}</p>
      </div>
    </Link>
  </li>
);

export default AllPagesMenuLink;
