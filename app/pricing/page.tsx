import Benefits from '@/components/pricing/benefits';
import FeaturesV2 from '@/components/pricing/features-v2';
import Pricing from '@/components/pricing/pricing';
import Cta from '@/components/shared/cta';
import { generateMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

export const metadata: Metadata = generateMetadata(
  'Pricing || Nexsas',
  'Flexible retainers and project scopes for every stage of growth — from focused launches to long-term brand and marketing partnerships.'
);

const PricingPage = () => {
  return (
    <div className="bg-background-13">
      <Pricing />
      <Benefits />
      <FeaturesV2 />
      <Cta />
    </div>
  );
};

export default PricingPage;
