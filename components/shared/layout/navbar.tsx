'use client';

import RevealAnimation from '@/components/animation/reveal-animation';
import ButtonPrimaryV2 from '@/components/shared/ui/button/button-primary-v2';
import { navItems } from '@/data/navbar';
import { useNavbarScroll } from '@/hooks/useScrollHeader';
import mobileLogo from '@/public/images/logo/wambia-icon.svg';
import { cn } from '@/utils/cn';
import Image from 'next/image';
import Link from 'next/link';

const Navbar = () => {
  const { isScrolled } = useNavbarScroll(100);

  return (
    <header>
      <div
        className={cn(
          'has-top-nav fixed left-1/2 z-50 mx-auto w-[calc(100%-2rem)] max-w-[340px] -translate-x-1/2 transition-all duration-500 ease-in-out min-[425px]:max-w-[375px] sm:max-w-[480px] md:max-w-[560px] lg:max-w-[640px] xl:max-w-[860px]',
          isScrolled ? 'top-2' : 'top-5'
        )}
      >
        <RevealAnimation direction="up" offset={100}>
          <div className="flex w-full items-center justify-between rounded-full bg-surface py-1.5 pr-1.5 pl-5 opacity-0 backdrop-blur-[25px] md:pl-6">
            <div>
              <Link href="/">
                <span className="sr-only">Home</span>
                <figure className="block w-8 md:w-9">
                  <Image src={mobileLogo} alt="Wambia Dezign" className="block h-auto w-full" priority />
                </figure>
              </Link>
            </div>

            <nav className="hidden items-center xl:flex" aria-label="Primary">
              <ul className="flex items-center">
                {navItems.map((item) => (
                  <li key={item.href} className="nav-item relative cursor-pointer">
                    <Link
                      href={item.href}
                      className="text-tagline-2 text-secondary/70 hover:border-stroke-2 hover:text-secondary flex items-center gap-1 rounded-full border border-transparent px-3.5 py-1.5 font-normal transition-all duration-200"
                    >
                      <span>{item.title}</span>
                    </Link>
                  </li>
                ))}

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
                className="nav-hamburger bg-background-4 flex size-10 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-full"
                onClick={() => window.dispatchEvent(new Event('mobile-menu:open'))}
                aria-label="Open menu"
              >
                <span className="block h-0.5 w-5 rounded-full bg-[#F5F5F5]" />
                <span className="block h-0.5 w-5 rounded-full bg-[#F5F5F5]" />
                <span className="block h-0.5 w-5 rounded-full bg-[#F5F5F5]" />
              </button>
            </div>

          </div>
        </RevealAnimation>
      </div>
    </header>
  );
};

export default Navbar;
