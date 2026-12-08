import asana from '@/public/images/icons/asana-black.svg';
import cloudWatch from '@/public/images/icons/cloud-watch-black.svg';
import dropbox from '@/public/images/icons/dropbox-black.svg';
import hotjar from '@/public/images/icons/hotjar-black.svg';
import lattice from '@/public/images/icons/lattice-black.svg';
import notion from '@/public/images/icons/notion-black.svg';
import scapic from '@/public/images/icons/scapic-black.svg';
import spotify from '@/public/images/icons/spotify-black.svg';
import type { StatCard } from '@/interface';

export const statCards: StatCard[] = [
  {
    logo: notion,
    logoAlt: 'Notion',
    value: 2,
    suffix: 'x',
    label: 'ROI improvement',
    tall: true,
  },
  { logo: spotify, logoAlt: 'Spotify' },
  { logo: scapic, logoAlt: 'Scapic' },
  {
    logo: cloudWatch,
    logoAlt: 'CloudWatch',
    value: 40,
    suffix: '%',
    label: 'cost reduction',
    tall: true,
  },
  {
    logo: hotjar,
    logoAlt: 'Hotjar',
    value: 1.5,
    suffix: 'M',
    label: 'annual savings',
    fractionDigits: 1,
    tall: true,
  },
  { logo: asana, logoAlt: 'Asana' },
  { logo: dropbox, logoAlt: 'Dropbox' },
  {
    logo: lattice,
    logoAlt: 'Lattice',
    value: 20,
    suffix: '%',
    label: 'improved scalability',
    tall: true,
  },
];
