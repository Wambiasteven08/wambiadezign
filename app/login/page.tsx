import Login from '@/components/authentication/login';
import Cta from '@/components/shared/cta';
import { generateMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

export const metadata: Metadata = generateMetadata(
  'Login || Nexsas',
  'Login to the Nexsas client portal to review project updates, shared files, and team messages.'
);

const LoginPage = () => {
  return (
    <div className="bg-background-13">
      <Login />
      <Cta />
    </div>
  );
};

export default LoginPage;
