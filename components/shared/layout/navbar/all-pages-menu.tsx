'use client';

import AllPagesMenuLink from '@/components/shared/layout/navbar/all-pages-menu-link';
import { allPagesMenuColumns, megaMenuFeature } from '@/data/navbar';
import featuredImage from '@/public/images/ns-img-01.jpg';
import { cn } from '@/utils/cn';
import Image from 'next/image';
import Link from 'next/link';

export const ALL_PAGES_MEGA_MENU_ID = 'all-pages-mega-menu';

interface AllPagesMenuProps {
  menuDropdownId: string | null;
  setMenuDropdownId: (id: string | null) => void;
}

const AllPagesMenu = ({ menuDropdownId, setMenuDropdownId }: AllPagesMenuProps) => {
  const handleClose = () => setMenuDropdownId(null);
  const isOpen = menuDropdownId === ALL_PAGES_MEGA_MENU_ID;

  return (
    <div
      id={ALL_PAGES_MEGA_MENU_ID}
      className={cn(
        'mega-menu border-stroke-1 pointer-events-none absolute top-full z-50 mt-3 rounded-[20px] border bg-surface p-5 opacity-0 shadow-lg transition-all duration-300 xl:p-5',
        isOpen && 'active'
      )}
    >
      <div className="flex w-full flex-col items-stretch gap-6 lg:flex-row lg:gap-8">
        {allPagesMenuColumns.map((column) => (
          <ul key={column[0]?.href} className="w-full shrink-0 space-y-1 lg:w-60">
            {column.map((item) => (
              <AllPagesMenuLink key={item.href} {...item} onClose={handleClose} />
            ))}
          </ul>
        ))}

        <Link
          href={megaMenuFeature.href}
          className="flex w-full min-w-0 flex-1 self-stretch"
          onClick={handleClose}
        >
          <figure className="group relative min-h-[280px] w-full flex-1 overflow-hidden rounded-[14px] lg:min-h-0">
            <Image
              src={featuredImage}
              alt={megaMenuFeature.imageAlt}
              fill
              sizes="(min-width: 1280px) 480px, 100vw"
              className="h-full w-full rounded-[14px] object-cover transition-all duration-500 ease-in-out group-hover:scale-105"
            />
            <div className="absolute inset-0 rounded-[14px] bg-linear-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute right-4 bottom-4 left-4 space-y-1 transition-all duration-500 ease-in-out group-hover:bottom-5">
              <h3 className="text-heading-6 font-medium text-white">{megaMenuFeature.title}</h3>
              <p className="text-tagline-3 max-w-65 font-normal text-white/70">
                {megaMenuFeature.description}
              </p>
            </div>
          </figure>
        </Link>
      </div>
    </div>
  );
};

export default AllPagesMenu;
