import RevealAnimation from '@/components/animation/reveal-animation';
import { footerCopyright, footerSocialLinks } from '@/data/footer';
import wambiaIcon from '@/public/images/logo/wambia-icon.svg';
import Image from 'next/image';
import Link from 'next/link';

/* Minimal footer: copyright (left) · Wambia Dezign icon (centre) · social links (right).
   Stacks and centres on small screens. */
const Footer = () => {
  return (
    <footer className="footer relative z-0 mt-20 bg-[#050505]">
      <div className="main-container">
        <RevealAnimation delay={0.1} offset={10} start="top 105%">
          <div className="grid grid-cols-1 items-center gap-y-8 py-14 md:grid-cols-3 md:py-16">
            {/* Centre: logo + legal (first on mobile) */}
            <div className="flex flex-col items-center gap-4 md:order-2">
              <Link href="/" aria-label="Wambia Dezign home" className="block w-11 transition-opacity duration-300 hover:opacity-70">
                <Image src={wambiaIcon} alt="Wambia Dezign" className="h-auto w-full" />
              </Link>
              <nav aria-label="Legal" className="text-tagline-3 flex items-center gap-4 text-secondary/50">
                <Link href="/privacy-policy" className="transition-colors hover:text-secondary">
                  Privacy
                </Link>
                <Link href="/terms-conditions" className="transition-colors hover:text-secondary">
                  Terms
                </Link>
              </nav>
            </div>

            {/* Left: copyright */}
            <p className="text-tagline-3 mx-auto text-center font-medium tracking-[0.06em] text-secondary/60 uppercase md:order-1 md:mx-0 md:text-left">
              {footerCopyright}
            </p>

            {/* Right: social links */}
            <ul className="flex items-center justify-center gap-6 md:order-3 md:justify-end">
              {footerSocialLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.title}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={item.title}
                      className="flex size-10 items-center justify-center text-secondary transition-opacity duration-300 hover:opacity-60"
                    >
                      <span className="sr-only">{item.label}</span>
                      <Icon className="size-6" aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </RevealAnimation>
      </div>
    </footer>
  );
};

export default Footer;
