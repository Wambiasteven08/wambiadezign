import RevealAnimation from '@/components/animation/reveal-animation';
import {
  footerColumns,
  footerCopyright,
  footerDescription,
  footerSocialLinks,
} from '@/data/footer';
import mainLogo from '@/public/images/logo/main-logo.svg';
import Image from 'next/image';
import Link from 'next/link';
import { Fragment } from 'react';

const Footer = () => {
  return (
    <footer className="footer relative z-0 overflow-hidden bg-background-1">
      <div className="main-container px-5">
        <div className="grid grid-cols-12 justify-between gap-x-0 gap-y-16 pt-39 pb-12">
          <RevealAnimation delay={0.1} asChild>
            <div className="col-span-12 xl:col-span-4">
              <div className="max-w-[306px]">
                <figure>
                  <Image src={mainLogo} alt="Nexsas Logo" />
                </figure>
                <p className="mt-4 mb-7 text-tagline-1 font-normal text-background-14/60">
                  {footerDescription}
                </p>
                <div className="flex items-center gap-3">
                  {footerSocialLinks.map((item, index) => {
                    const Icon = item.icon;

                    return (
                      <Fragment key={item.href}>
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block transition-transform duration-500 hover:-translate-y-1"
                        >
                          <span className="sr-only">{item.label}</span>
                          <Icon className="size-6" aria-hidden="true" />
                        </a>
                        {index < footerSocialLinks.length - 1 && (
                          <div className="h-6 w-px bg-stroke-3" />
                        )}
                      </Fragment>
                    );
                  })}
                </div>
              </div>
            </div>
          </RevealAnimation>

          <div className="col-span-12 grid grid-cols-12 gap-x-0 gap-y-8 xl:col-span-8">
            {footerColumns.map((column, index) => (
              <div key={column.title} className="col-span-12 md:col-span-4">
                <RevealAnimation delay={(index + 2) / 10} asChild>
                  <div className="space-y-8">
                    <p className="text-tagline-1 font-medium text-secondary sm:text-heading-6">
                      {column.title}
                    </p>
                    <ul className="space-y-5">
                      {column.links.map((item) => (
                        <li key={item.href}>
                          <Link href={item.href} className="footer-link-v2">
                            {item.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </RevealAnimation>
              </div>
            ))}
          </div>
        </div>

        <RevealAnimation delay={0.7} offset={10} start="top 105%" asChild>
          <div className="relative pt-[26px] pb-[42px] text-center">
            <div className="absolute top-0 right-0 left-0 mx-auto h-px origin-center bg-stroke-3" />
            <p className="text-tagline-1 font-medium text-secondary">{footerCopyright}</p>
          </div>
        </RevealAnimation>
      </div>
    </footer>
  );
};

export default Footer;
