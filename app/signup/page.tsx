import Signup from '@/components/authentication/signup';
import Cta from '@/components/shared/cta';
import { generateMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

export const metadata: Metadata = generateMetadata(
  'Sign Up || Nexsas',
  'Create a Nexsas client portal account to explore project updates, deliverables, and collaboration features.'
);

const SignupPage = () => {
  return (
    <div className="bg-background-13">
      <Signup />
      <Cta />
    </div>
  );
};

export default SignupPage;
