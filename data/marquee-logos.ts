import data from './clients.json';

// Edited from the dashboard (Pages CMS): "Client logos"
export interface MarqueeLogo {
  src: string;
  alt: string;
  /** Display height in px at hero size, balanced for each logo's shape */
  height: number;
}

export const marqueeLogos: MarqueeLogo[] = data.clients.map((client) => ({
  src: client.logo,
  alt: client.name,
  height: client.height || 36,
}));
