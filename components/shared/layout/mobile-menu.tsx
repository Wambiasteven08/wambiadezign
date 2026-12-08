'use client';

import { ChevronRightIcon, CloseIcon } from '@/components/shared/icons';
import { allPagesMenuItems, mobileNavItems } from '@/data/navbar';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { cn } from '@/utils/cn';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import mobileLogo from '@/public/images/logo/wambia-icon.svg';

const BACKDROP_DURATION = 0.45;
const DRAWER_DURATION = 0.75;
const PANEL_DURATION = 0.65;
const ROOT_FADE_DURATION = 0.35;
const DRAWER_EASE = 'power2.inOut';
const PANEL_EASE = 'power2.inOut';

gsap.registerPlugin(useGSAP);

const MobileMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isPanelVisible, setIsPanelVisible] = useState(false);
  const sidebarRef = useRef<HTMLElement | null>(null);
  const backdropRef = useRef<HTMLButtonElement | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const isOpenRef = useRef(false);
  const isPanelOpenRef = useRef(false);
  const prevOverflowRef = useRef('');
  const isDesktop = useMediaQuery('(min-width: 1280px)');

  useGSAP(() => {
    gsap.set(sidebarRef.current, { xPercent: -100, autoAlpha: 0 });
    gsap.set(backdropRef.current, { autoAlpha: 0 });
    gsap.set(panelRef.current, { xPercent: 100, autoAlpha: 0 });
    gsap.set(rootRef.current, { autoAlpha: 1 });
  }, []);

  const lockBody = () => {
    prevOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.classList.add('overflow-hidden');
  };

  const unlockBody = () => {
    document.body.style.overflow = prevOverflowRef.current;
    document.body.classList.remove('overflow-hidden');
  };

  const resetPanel = () => {
    isPanelOpenRef.current = false;
    setIsPanelVisible(false);
    gsap.set(panelRef.current, { xPercent: 100, autoAlpha: 0 });
    gsap.set(rootRef.current, { autoAlpha: 1, pointerEvents: 'auto' });
  };

  const openMenu = () => {
    if (!sidebarRef.current || isOpenRef.current) return;

    isOpenRef.current = true;
    setIsOpen(true);
    lockBody();

    gsap.killTweensOf([sidebarRef.current, backdropRef.current]);
    gsap
      .timeline()
      .to(backdropRef.current, { autoAlpha: 1, duration: BACKDROP_DURATION }, 0)
      .to(
        sidebarRef.current,
        {
          xPercent: 0,
          autoAlpha: 1,
          duration: DRAWER_DURATION,
          ease: DRAWER_EASE,
        },
        0
      );
  };

  const closeMenu = (immediate = false) => {
    if (!sidebarRef.current || !isOpenRef.current) return;

    const duration = immediate ? 0 : DRAWER_DURATION;
    const backdropDuration = immediate ? 0 : BACKDROP_DURATION;
    const panelDuration = immediate ? 0 : PANEL_DURATION;

    gsap.killTweensOf([sidebarRef.current, backdropRef.current, panelRef.current, rootRef.current]);

    const finish = () => {
      isOpenRef.current = false;
      unlockBody();
      resetPanel();
      setIsOpen(false);
    };

    const timeline = gsap.timeline({ onComplete: finish });

    if (isPanelOpenRef.current) {
      timeline.to(
        panelRef.current,
        {
          xPercent: 100,
          autoAlpha: 0,
          duration: panelDuration,
          ease: PANEL_EASE,
        },
        0
      );
    }

    timeline
      .to(
        sidebarRef.current,
        {
          xPercent: -100,
          autoAlpha: 0,
          duration,
          ease: DRAWER_EASE,
        },
        0
      )
      .to(backdropRef.current, { autoAlpha: 0, duration: backdropDuration }, 0);
  };

  const openPanel = () => {
    if (!isOpenRef.current || isPanelOpenRef.current) return;

    isPanelOpenRef.current = true;
    setIsPanelVisible(true);
    gsap.killTweensOf([panelRef.current, rootRef.current]);

    gsap.to(rootRef.current, {
      autoAlpha: 0,
      duration: ROOT_FADE_DURATION,
      ease: 'power1.inOut',
      pointerEvents: 'none',
    });

    gsap.fromTo(
      panelRef.current,
      { xPercent: 100, autoAlpha: 1 },
      {
        xPercent: 0,
        autoAlpha: 1,
        duration: PANEL_DURATION,
        ease: PANEL_EASE,
      }
    );
  };

  const closePanel = () => {
    if (!isPanelOpenRef.current) return;

    const timeline = gsap.timeline({
      onComplete: () => {
        isPanelOpenRef.current = false;
        setIsPanelVisible(false);
      },
    });

    timeline
      .to(
        panelRef.current,
        {
          xPercent: 100,
          autoAlpha: 0,
          duration: PANEL_DURATION,
          ease: PANEL_EASE,
        },
        0
      )
      .to(
        rootRef.current,
        {
          autoAlpha: 1,
          duration: ROOT_FADE_DURATION,
          ease: 'power1.inOut',
          pointerEvents: 'auto',
        },
        0.08
      );
  };

  useEffect(() => {
    if (isDesktop) closeMenu(true);
  }, [isDesktop]);

  useEffect(() => {
    const onOpen = () => openMenu();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !isOpenRef.current) return;

      if (isPanelOpenRef.current) {
        closePanel();
        return;
      }

      closeMenu();
    };

    window.addEventListener('mobile-menu:open', onOpen);
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('mobile-menu:open', onOpen);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <>
      <button
        type="button"
        ref={backdropRef}
        className={cn(
          'mobile-nav-backdrop fixed inset-0 z-60 bg-card/40 opacity-0 xl:hidden',
          isOpen ? 'pointer-events-auto' : 'pointer-events-none'
        )}
        aria-label="Close menu"
        tabIndex={-1}
        onClick={() => closeMenu()}
      />

      <aside
        id="mobile-nav-sidebar"
        ref={sidebarRef}
        className={cn(
          'sidebar fixed top-0 left-0 z-70 flex h-dvh w-full flex-col overflow-hidden bg-surface shadow-xl md:w-[min(100vw,22rem)] xl:hidden',
          isOpen ? 'pointer-events-auto visible' : 'pointer-events-none invisible'
        )}
        aria-hidden={!isOpen}
      >
        <div ref={rootRef} className="mobile-nav-root flex min-h-0 flex-1 flex-col" data-mobile-root>
          <div className="border-stroke-1 flex items-center justify-between border-b bg-surface px-7 py-5">
            <Link href="/" className="block w-full max-w-[44px]" onClick={() => closeMenu()}>
              <span className="sr-only">Home</span>
              <Image src={mobileLogo} alt="Wambia Dezign" className="size-full object-cover" priority />
            </Link>
            <button
              type="button"
              className="nav-hamburger-close flex size-9 cursor-pointer items-center justify-center rounded-md text-secondary transition-all duration-300 hover:bg-background-4"
              aria-label="Close menu"
              onClick={() => closeMenu()}
            >
              <CloseIcon className="size-5 stroke-current" />
            </button>
          </div>

          <nav className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain p-7" aria-label="Mobile">
            <ul className="space-y-6">
              {mobileNavItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="mobile-nav-link block text-heading-6 text-secondary transition-colors"
                    onClick={() => closeMenu()}
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  className="mobile-nav-mega flex w-full cursor-pointer items-center justify-between gap-2 text-left text-heading-6 text-secondary transition-colors"
                  onClick={openPanel}
                >
                  All pages
                  <ChevronRightIcon className="size-4.5 shrink-0 stroke-secondary" aria-hidden="true" />
                </button>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="mobile-nav-link block text-heading-6 text-secondary transition-colors"
                  onClick={() => closeMenu()}
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div
          ref={panelRef}
          className={cn(
            'mobile-nav-panel absolute inset-0 z-10 flex flex-col bg-surface',
            isPanelVisible ? 'pointer-events-auto visible' : 'pointer-events-none invisible'
          )}
          data-panel="all-pages"
        >
          <div className="border-stroke-1 flex items-center gap-2 border-b bg-surface px-4 py-4">
            <button
              type="button"
              className="mobile-nav-back flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md text-secondary transition-all duration-300 hover:bg-background-4"
              aria-label="Back to menu"
              onClick={closePanel}
            >
              <ChevronRightIcon className="size-5 rotate-180 stroke-current" aria-hidden="true" />
            </button>
            <h2 className="min-w-0 flex-1 truncate text-base font-semibold text-secondary">All pages</h2>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-4">
            <ul className="space-y-1">
              {allPagesMenuItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="mobile-nav-link block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                    onClick={() => closeMenu()}
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </aside>
    </>
  );
};

export default MobileMenu;
