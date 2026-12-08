import Experience from '@/components/our-team/experience';
import Faq from '@/components/our-team/faq';
import Teams from '@/components/our-team/teams';
import Testimonial from '@/components/our-team/testimonial';
import Cta from '@/components/shared/cta';
import { generateMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

export const metadata: Metadata = generateMetadata(
  'Team || Wambia Dezign',
  'Meet the designers, developers, strategists, and marketers behind Wambia Dezign—the creative minds building brands and digital experiences that perform.'
);

const TeamPage = () => {
  return (
    <div className="bg-background-13">
      <Teams />
      <Experience />
      <Testimonial />
      <Faq />
      <Cta />
    </div>
  );
};

export default TeamPage;
