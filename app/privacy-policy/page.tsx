import Privacy from '@/components/privacy-policy/privacy';
import Cta from '@/components/shared/cta';
import { generateMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

export const metadata: Metadata = generateMetadata(
  'Privacy Policy || Wambia Dezign',
  'How Wambia Dezign collects, uses, and protects your personal information across our website, inquiries, and client engagements.'
);

const PrivacyPolicyPage = () => {
  return (
    <div className="bg-background-13">
      <Privacy />
      <Cta />
    </div>
  );
};

export default PrivacyPolicyPage;
