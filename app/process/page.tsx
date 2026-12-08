import ProcessFaq from '@/components/process/faq';
import ProcessSteps from '@/components/process/process-steps';
import Cta from '@/components/shared/cta';
import { generateMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

export const metadata: Metadata = generateMetadata(
  'Process || Wambia Dezign',
  'From discovery to launch in five clear phases — a proven Wambia Dezign process built around aligned goals, thoughtful design, quality build, and a confident launch.'
);

const ProcessPage = () => {
  return (
    <div className="bg-background-13">
      <ProcessSteps />
      <ProcessFaq />
      <Cta />
    </div>
  );
};

export default ProcessPage;
