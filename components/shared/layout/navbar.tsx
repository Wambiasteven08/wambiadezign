'use client';

import RevealAnimation from '@/components/animation/reveal-animation';
import ButtonPrimaryV2 from '@/components/shared/ui/button/button-primary-v2';
import { navItems } from '@/data/navbar';
import { useNavbarScroll } from '@/hooks/useScrollHeader';
import mobileLogo from '@/public/images/logo/wambia-icon.svg';
import mainLogo from '@/public/images/logo/wambia-horizontal.svg';
import { cn } from '@/utils/cn';
import Image from 'next/image';
import Link from 'next/link';

const Navbar = () => {
  const { isScrolled } = useNavbarScroll(100);

  return (
    <header>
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

          </div>
        </RevealAnimation>
      </div>
    </header>
  );
};

export default Navbar;
