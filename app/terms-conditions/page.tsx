import Cta from '@/components/shared/cta';
import Terms from '@/components/terms-conditions/terms';
import { generateMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

export const metadata: Metadata = generateMetadata(
  'Terms & Conditions || Wambia Dezign',
  'The terms and conditions that govern your use of the Wambia Dezign website and engagement of our digital agency services.'
);

const TermsConditionsPage = () => {
  return (
    <div className="bg-background-13">
      <Terms />
      <Cta />
    </div>
  );
};

export default TermsConditionsPage;
