import Contact from '@/components/contact/contact';
import ContactMap from '@/components/contact/contact-map';
import Cta from '@/components/shared/cta';
import { generateMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

export const metadata: Metadata = generateMetadata(
  'Contact || Wambia Dezign',
  "Have a website to build, a brand to refresh, or a campaign to launch? Tell us about your goals and we'll get back to you within one business day."
);

const ContactPage = () => {
  return (
    <div className="bg-background-13">
      <Contact />
      <ContactMap />
      <Cta />
    </div>
  );
};

export default ContactPage;
