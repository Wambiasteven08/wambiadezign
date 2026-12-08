'use client';

import RevealAnimation from '@/components/animation/reveal-animation';
import { ArrowDownIcon } from '@/components/shared/icons';
import AllPagesMenu, {
  ALL_PAGES_MEGA_MENU_ID,
} from '@/components/shared/layout/navbar/all-pages-menu';
import ButtonPrimaryV2 from '@/components/shared/ui/button/button-primary-v2';
import { navItems } from '@/data/navbar';
import { useNavbarScroll } from '@/hooks/useScrollHeader';
import mobileLogo from '@/public/images/logo/wambia-icon.svg';
import mainLogo from '@/public/images/logo/wambia-horizontal.svg';
import { cn } from '@/utils/cn';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

const Navbar = () => {
  const [menuDropdownId, setMenuDropdownId] = useState<string | null>(null);
  const { isScrolled } = useNavbarScroll(100);
  const isAllPagesOpen = menuDropdownId === ALL_PAGES_MEGA_MENU_ID;

  return (
    <header onMouseLeave={() => setMenuDropdownId(null)}>
      <div
        className={cn(
          'lp:max-w-[1290px]! has-top-nav fixed left-1/2 z-50 mx-auto w-full max-w-[350px] -translate-x-1/2 transition-all duration-500 ease-in-out min-[425px]:max-w-[375px] min-[500px]:max-w-[450px] sm:max-w-[540px] md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1140px]',
          isScrolled ? 'top-2' : 'top-5'
        )}
      >
        <RevealAnimation direction="up" offset={100}>
          <div className="flex w-full items-center justify-between rounded-full bg-surface px-2.5 py-2.5 opacity-0 backdrop-blur-[25px] xl:py-0">
            <div>
              <Link href="/">
                <span className="sr-only">Home</span>
                <figure className="hidden lg:block lg:w-[190px]">
                  <Image src={mainLogo} alt="Wambia Dezign" priority />
                </figure>
                <figure className="block w-[40px] p-1 lg:hidden">
                  <Image src={mobileLogo} alt="Wambia Dezign" className="block w-full" priority />
                </figure>
              </Link>
            </div>

            <nav className="hidden items-center xl:flex" aria-label="Primary">
              <ul className="flex items-center">
                {navItems.map((item) => (
                  <li key={item.href} className="nav-item relative cursor-pointer py-2.5">
                    <Link
                      href={item.href}
                      className="text-tagline-1 text-secondary/60 hover:border-stroke-2 hover:text-secondary flex items-center gap-1 rounded-full border border-transparent px-4 py-2 font-normal transition-all duration-200"
                    >
                      <span>{item.title}</span>
                    </Link>
                  </li>
                ))}

                <li
                  data-menu={ALL_PAGES_MEGA_MENU_ID}
                  className={cn(
                    'nav-item relative cursor-pointer py-2.5',
                    isAllPagesOpen && 'active menu-active'
                  )}
                  onMouseEnter={() => setMenuDropdownId(ALL_PAGES_MEGA_MENU_ID)}
                >
                  <Link
                    href="#"
                    onClick={(event) => event.preventDefault()}
                    className="text-tagline-1 text-secondary/60 hover:border-stroke-2 hover:text-secondary flex items-center gap-1 rounded-full border border-transparent px-4 py-2 font-normal transition-all duration-200"
                  >
                    <span>All pages</span>
                    <span className="nav-arrow block origin-center translate-y-px transition-all duration-300">
                      <ArrowDownIcon className="size-4 stroke-current stroke-[1.5]" />
                    </span>
                  </Link>
                  <div
                    className={cn(
                      'mega-menu-bridge absolute top-full left-1/2 z-40 h-3 w-screen -translate-x-1/2 bg-transparent opacity-0',
                      isAllPagesOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none'
                    )}
                  />
                </li>
              </ul>
            </nav>

            <div className="hidden items-center justify-center xl:flex">
              <Link href="/contact" className="inline-flex shrink-0">
                <ButtonPrimaryV2 text="Contact Us" />
              </Link>
            </div>

            <div className="block xl:hidden">
              <button
                type="button"
                className="nav-hamburger bg-background-4 flex size-12 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-full"
                onClick={() => window.dispatchEvent(new Event('mobile-menu:open'))}
                aria-label="Open menu"
              >
                <span className="bg-stroke-9 block h-0.5 w-6" />
                <span className="bg-stroke-9 block h-0.5 w-6" />
                <span className="bg-stroke-9 block h-0.5 w-6" />
              </button>
            </div>

            <AllPagesMenu menuDropdownId={menuDropdownId} setMenuDropdownId={setMenuDropdownId} />
          </div>
        </RevealAnimation>
      </div>
    </header>
  );
};

export default Navbar;
