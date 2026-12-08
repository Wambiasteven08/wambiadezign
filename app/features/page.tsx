import Features from '@/components/features/features';
import FeaturesCardTwo from '@/components/features/features-card-two';
import Reviews from '@/components/features/reviews';
import Cta from '@/components/shared/cta';
import Team from '@/components/shared/team';
import { generateMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

export const metadata: Metadata = generateMetadata(
  'Features || Wambia Dezign',
  'Explore the full stack of Wambia Dezign capabilities — brand strategy, UI/UX design, web development, and marketing built to deliver measurable results.'
);

const FeaturesPage = () => {
  return (
    <div className="bg-background-13">
      <Features />
      <Team
        title="The creative minds behind Wambia Dezign"
        description="Designers, developers, strategists, and marketers working together to build brands and digital experiences that perform."
        className="pt-14 pb-14 md:pt-16 md:pb-16 lg:pt-[88px] lg:pb-[88px] xl:pt-[180px] xl:pb-[100px]"
      />
      <FeaturesCardTwo />
      <Reviews />
      <Cta />
    </div>
  );
};

export default FeaturesPage;
