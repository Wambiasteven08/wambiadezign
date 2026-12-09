import SmoothScrollProvider from '@/components/animation/smooth-scroll';
import Footer from '@/components/shared/layout/footer';
import MobileMenu from '@/components/shared/layout/mobile-menu';
import Navbar from '@/components/shared/layout/navbar';
import IntroLoader from '@/components/shared/intro-loader';
import { introPrepaintScript } from '@/utils/intro';
import ScrollToTop from '@/components/shared/scroll-to-top';
import { defaultMetadata } from '@/utils/generateMetaData';
import { fontVariables } from '@/utils/font';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import './globals.css';

export const metadata: Metadata = defaultMetadata;

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introPrepaintScript }} />
      </head>
      <body className="antialiased">
        <IntroLoader />
        <Suspense>
          <SmoothScrollProvider>
            <Navbar />
            <MobileMenu />
            <main>{children}</main>
            <Footer />
            <ScrollToTop />
          </SmoothScrollProvider>
        </Suspense>
      </body>
    </html>
  );
};

export default RootLayout;
