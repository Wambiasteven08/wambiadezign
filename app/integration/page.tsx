import IntegrationCard from '@/components/integration/integration-card';
import Cta from '@/components/shared/cta';
import { generateMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

export const metadata: Metadata = generateMetadata(
  'Integration || Nexsas',
  'Nexsas builds with the platforms and tools your team already uses—from design and collaboration to development, analytics, and deployment.'
);

const IntegrationPage = () => {
  return (
    <div className="bg-background-13">
      <IntegrationCard />
      <Cta />
    </div>
  );
};

export default IntegrationPage;
