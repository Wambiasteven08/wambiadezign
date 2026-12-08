import {
  Funnel_Display,
  IBM_Plex_Mono,
  Instrument_Serif,
  Inter_Tight,
  Manrope,
  Sora,
  Space_Grotesk,
} from 'next/font/google';

const interTight = Inter_Tight({
  variable: '--font-inter-tight',
  subsets: ['latin'],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: '--font-ibm-plex-mono',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const instrumentSerif = Instrument_Serif({
  variable: '--font-instrument-serif',
  subsets: ['latin'],
  weight: '400',
});

const manrope = Manrope({
  variable: '--font-manrope',
  subsets: ['latin'],
});

const sora = Sora({
  variable: '--font-sora',
  subsets: ['latin'],
});

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
});

const funnelDisplay = Funnel_Display({
  variable: '--font-funnel-display',
  subsets: ['latin'],
});

export const fontVariables = [
  interTight.variable,
  ibmPlexMono.variable,
  instrumentSerif.variable,
  manrope.variable,
  sora.variable,
  spaceGrotesk.variable,
  funnelDisplay.variable,
].join(' ');

export { funnelDisplay, ibmPlexMono, instrumentSerif, interTight, manrope, sora, spaceGrotesk };
