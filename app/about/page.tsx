import AboutFeatures from '@/components/about/features';
import OurMission from '@/components/about/our-mission';
import OurVision from '@/components/about/our-vision';
import Cta from '@/components/shared/cta';
import Team from '@/components/shared/team';
import { generateMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

export const metadata: Metadata = generateMetadata(
  'About || Wambia Dezign',
  'Wambia Dezign is a full-service digital agency uniting brand strategy, UI/UX design, web development, and marketing to help ambitious brands grow with purpose.'
);

const AboutPage = () => {
  return (
    <div className="bg-background-13">
      <AboutFeatures />
      <OurMission />
      <OurVision />
      <Team
        title="The people behind Wambia Dezign"
        description="A multidisciplinary team of designers, developers, and strategists dedicated to building brands and digital experiences that deliver results."
        limit={6}
      />
      <Cta />
    </div>
  );
};

export default AboutPage;
