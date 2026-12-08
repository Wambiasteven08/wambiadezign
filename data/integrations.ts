import confluence from '@/public/images/icons/confluence.svg';
import edge from '@/public/images/icons/edge.svg';
import figma from '@/public/images/icons/figma.svg';
import framer from '@/public/images/icons/framer.svg';
import gmail from '@/public/images/icons/gmail.svg';
import google from '@/public/images/icons/google.svg';
import googleMeet from '@/public/images/icons/google-meet.svg';
import marvel from '@/public/images/icons/marvel.svg';
import microsoft from '@/public/images/icons/microsoft.svg';
import msYammer from '@/public/images/icons/ms_yammer.svg';
import slack from '@/public/images/icons/slack.svg';
import snapchat from '@/public/images/icons/snapchat.svg';
import vl from '@/public/images/icons/vl.svg';
import type { StaticImageData } from 'next/image';

export interface IntegrationIcon {
  src: StaticImageData;
  alt: string;
}

export const integrationIcons: IntegrationIcon[] = [
  { src: googleMeet, alt: 'Google Meet' },
  { src: gmail, alt: 'Gmail' },
  { src: marvel, alt: 'Marvel' },
  { src: confluence, alt: 'Confluence' },
  { src: framer, alt: 'Framer' },
  { src: vl, alt: 'VL' },
  { src: edge, alt: 'Microsoft Edge' },
  { src: confluence, alt: 'Confluence' },
  { src: slack, alt: 'Slack' },
  { src: snapchat, alt: 'Snapchat' },
  { src: google, alt: 'Google' },
  { src: msYammer, alt: 'Microsoft Yammer' },
  { src: microsoft, alt: 'Microsoft' },
  { src: figma, alt: 'Figma' },
];
