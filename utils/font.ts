import localFont from 'next/font/local';

// Wambia Dezign brand font: Red Hat Display (variable, weights 300–900)
export const redHatDisplay = localFont({
  src: [
    {
      path: '../public/fonts/red-hat-display/RedHatDisplay-Variable.woff2',
      weight: '300 900',
      style: 'normal',
    },
    {
      path: '../public/fonts/red-hat-display/RedHatDisplay-VariableItalic.woff2',
      weight: '300 900',
      style: 'italic',
    },
  ],
  variable: '--font-red-hat-display',
  display: 'swap',
});

export const fontVariables = redHatDisplay.variable;
