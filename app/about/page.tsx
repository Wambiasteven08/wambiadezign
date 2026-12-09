import {
  AboutApproach,
  AboutIntro,
  AboutMissionVision,
  AboutPhilosophy,
  AboutValues,
  AboutWhatWeDo,
} from '@/components/about/about-content';
import Cta from '@/components/shared/cta';
import { generateMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

export const metadata: Metadata = generateMetadata(
  'About || Wambia Dezign',
  'Wambia Dezign is an independent creative and digital studio in Nairobi, bringing together strategy, creativity and technology to turn ideas into meaningful brands, publications, campaigns and digital experiences.'
);

const AboutPage = () => {
  return (
    <div>
      <AboutIntro />
      <AboutMissionVision />
      <AboutPhilosophy />
      <AboutValues />
      <AboutWhatWeDo />
      <AboutApproach />
      <Cta
        badge="Let's talk"
        title="Let's start a creative journey."
        description="Have an idea, a challenge or something you've been meaning to bring to life? We'd love to hear about it. Let's explore what's possible and create something meaningful together."
        buttonText="Start a project"
      />
    </div>
  );
};

export default AboutPage;
