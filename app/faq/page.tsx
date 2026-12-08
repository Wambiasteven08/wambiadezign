import Faq from '@/components/faq/faq';
import Cta from '@/components/shared/cta';
import { generateMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

export const metadata: Metadata = generateMetadata(
  'FAQ || Nexsas',
  'Answers to common questions about working with Nexsas — our process, timelines, retainers, deliverables, privacy, and terms.'
);

const FaqPage = () => {
  return (
    <div className="bg-background-13">
      <Faq />
      <Cta />
    </div>
  );
};

export default FaqPage;
