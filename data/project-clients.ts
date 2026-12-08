import asana from '@/public/images/icons/asana-metal.svg';
import discord from '@/public/images/icons/discord-metal.svg';
import dropbox from '@/public/images/icons/dropbox-metal.svg';
import hotjar from '@/public/images/icons/hotjar-metal.svg';
import lattice from '@/public/images/icons/lattice-metal.svg';
import notion from '@/public/images/icons/notion-metal.svg';
import outreach from '@/public/images/icons/outreach-metal.svg';
import scapic from '@/public/images/icons/scapic-metal.svg';
import spotify from '@/public/images/icons/spotify-metal.svg';
import squarespace from '@/public/images/icons/squarespace-metal.svg';
import stripe from '@/public/images/icons/stripe-metal.svg';
import type { StaticImageData } from 'next/image';

export interface ClientLogo {
  src: StaticImageData;
  alt: string;
  width: number;
}

export const projectClients: ClientLogo[] = [
  { src: scapic, alt: 'Scapic company logo', width: 135 },
  { src: asana, alt: 'Asana company logo', width: 128 },
  { src: discord, alt: 'Discord company logo', width: 160 },
  { src: dropbox, alt: 'Dropbox company logo', width: 164 },
  { src: hotjar, alt: 'Hotjar company logo', width: 124 },
  { src: lattice, alt: 'Lattice company logo', width: 148 },
  { src: notion, alt: 'Notion company logo', width: 128 },
  { src: outreach, alt: 'Outreach company logo', width: 168 },
  { src: spotify, alt: 'Spotify company logo', width: 136 },
  { src: squarespace, alt: 'Squarespace company logo', width: 250 },
  { src: stripe, alt: 'Stripe company logo', width: 123 },
];
