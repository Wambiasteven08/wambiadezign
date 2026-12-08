import ServicesGrid from '@/components/services/services-grid';
import ServicesIntegration from '@/components/services/services-integration';
import ServicesUseCases from '@/components/services/services-use-cases';
import Cta from '@/components/shared/cta';
import { generateMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

export const metadata: Metadata = generateMetadata(
  'Services || Wambia Dezign',
  'Explore the full-service digital solutions Wambia Dezign offers—UI/UX design, web development, brand strategy, and marketing built to grow your brand.'
);

const ServicesPage = () => {
  return (
    <div className="bg-background-13">
      <ServicesGrid />
      <ServicesIntegration />
      <ServicesUseCases />
      <Cta />
    </div>
  );
};

export default ServicesPage;
