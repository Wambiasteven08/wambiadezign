import SecurityContent from '@/components/security/content';
import SecurityHero from '@/components/security/hero';
import Cta from '@/components/shared/cta';
import { generateMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

export const metadata: Metadata = generateMetadata(
  'Security || Nexsas',
  'How Nexsas secures client projects and delivery — confidentiality, secure development practices, and responsible data handling from kickoff through handoff.'
);

const SecurityPage = () => {
  return (
    <div className="bg-background-13">
      <SecurityHero />
      <SecurityContent />
      <Cta />
    </div>
  );
};

export default SecurityPage;
