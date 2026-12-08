import RevealAnimation from '@/components/animation/reveal-animation';
import PrivacyForm from '@/components/privacy-policy/privacy-form';
import img391 from '@/public/images/ns-img-391.png';
import Image from 'next/image';

const useInfoList = [
  'Respond to inquiries, proposals, and project requests',
  'Deliver contracted services and manage active engagements',
  'Process invoices, payments, and account administration',
  'Communicate with you about your projects and our services',
  'Screen for potential fraud or security risks',
  'Share relevant updates or agency news, when aligned with your preferences',
];

const deviceInfoList = [
  'Improve and optimize the Site experience',
  'Analyze visitor interactions for performance tracking',
  'Screen for potential risk and fraud',
];

const Privacy = () => {
  return (
    <section className="pt-32 pb-[100px] sm:pt-36 md:pt-42 xl:pt-[180px]">
      <div className="main-container">
        <div className="space-y-10 md:space-y-14 lg:space-y-[75px]">
          <div className="space-y-2">
            <RevealAnimation delay={0.1}>
              <h2>Data protection guidelines</h2>
            </RevealAnimation>
            <RevealAnimation delay={0.2}>
              <p>
                <span className="text-secondary">Wambia Dezign</span> is a digital agency operated by{' '}
                <span className="text-secondary">Wambia Dezign Technologies LLC</span>. We design, build,
                and deliver websites, brands, and digital experiences for clients worldwide. We are
                committed to protecting your privacy and handling your information transparently.
              </p>
            </RevealAnimation>
          </div>

          <RevealAnimation delay={0.3}>
            <div className="space-y-2">
              <h4 className="text-heading-5 font-normal text-secondary">Wambia Dezign privacy policy</h4>
              <p className="font-inter-tight text-tagline-1 font-normal text-secondary/60">
                This Privacy Policy describes how your personal information is collected, used, and
                shared when you visit, contact us, request a quote, create a client account, or
                engage Wambia Dezign for a project at{' '}
                <a href="https://Wambia Dezign.com" className="text-secondary">
                  https://Wambia Dezign.com
                </a>{' '}
                (the &quot;Site&quot;).
              </p>
            </div>
          </RevealAnimation>

          <RevealAnimation delay={0.4}>
            <div className="space-y-2">
              <h4 className="text-heading-5 font-normal text-secondary">
                Personal information we collect
              </h4>
              <div className="space-y-4">
                <p className="font-inter-tight text-tagline-1 font-normal text-secondary/60">
                  When you visit the Site, we automatically collect certain information about your
                  device, including information about your web browser, IP address, time zone, and
                  cookies installed on your device. Additionally, as you browse the Site, we collect
                  information about the individual pages you view, what websites or search terms
                  referred you to the Site, and how you interact with the Site. We call this
                  automatically-collected information{' '}
                  <span className="text-secondary">&quot;Device Information.&quot;</span>
                </p>
                <ul className="space-y-2.5">
                  <li className="font-inter-tight text-tagline-2 flex items-start gap-x-2 font-normal text-secondary/60 before:mt-2 before:block before:size-1.5 before:shrink-0 before:rounded-full before:bg-card before:content-['']">
                    <span>
                      <strong className="font-normal text-secondary">Cookies – </strong>
                      Data files placed on your device, often including an anonymous unique
                      identifier.
                      <br />( Learn more about cookies and how to disable them:{' '}
                      <a href="http://www.allaboutcookies.org" className="text-secondary">
                        http://www.allaboutcookies.org
                      </a>{' '}
                      )
                    </span>
                  </li>
                  <li className="font-inter-tight text-tagline-2 flex items-start gap-x-2 font-normal text-secondary/60 before:mt-2 before:block before:size-1.5 before:shrink-0 before:rounded-full before:bg-card before:content-['']">
                    <span>
                      <strong className="font-normal text-secondary">Log Files – </strong>
                      Track actions on the Site and collect IP address, browser type, ISP,
                      referring/exit pages, and timestamps.
                    </span>
                  </li>
                  <li className="font-inter-tight text-tagline-2 flex items-start gap-x-2 font-normal text-secondary/60 before:mt-2 before:block before:size-1.5 before:shrink-0 before:rounded-full before:bg-card before:content-['']">
                    <span>
                      <strong className="font-normal text-secondary">
                        Web Beacons, Tags, and Pixels –
                      </strong>{' '}
                      Electronic files to monitor site usage and interaction.
                    </span>
                  </li>
                  <li className="font-inter-tight text-tagline-2 flex items-start gap-x-2 font-normal text-secondary/60 before:mt-2 before:block before:size-1.5 before:shrink-0 before:rounded-full before:bg-card before:content-['']">
                    <span>
                      <strong className="font-normal text-secondary">
                        Google Analytics and Pixels –
                      </strong>{' '}
                      Collect traffic-related information and interaction behavior.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </RevealAnimation>

          <div>
            <div className="grid grid-cols-12 gap-y-[100px] lg:gap-[100px]">
              <div className="col-span-12 lg:col-span-6">
                <RevealAnimation delay={0.6}>
                  <div className="mb-[70px] text-left">
                    <p className="font-inter-tight text-tagline-1 max-w-[550px] font-normal text-secondary/60">
                      When you submit an inquiry, request a proposal, open a client account, or
                      engage us for a project, we collect information such as your name, email
                      address, company name, phone number, billing details, project requirements,
                      and any other information you choose to share so we can respond and deliver our
                      services.
                    </p>
                  </div>
                </RevealAnimation>
                <RevealAnimation delay={0.7}>
                  <figure className="w-full max-w-[595px] self-end overflow-hidden rounded-[20px]">
                    <Image src={img391} className="size-full object-cover" alt="support-contact" />
                  </figure>
                </RevealAnimation>
              </div>
              <RevealAnimation delay={0.8} className="col-span-12 lg:col-span-6">
                <div>
                  <PrivacyForm />
                </div>
              </RevealAnimation>
            </div>
          </div>

          <RevealAnimation delay={0.5}>
            <div className="space-y-2">
              <h4 className="text-heading-5 font-normal text-secondary">
                How we use your personal information
              </h4>
              <div className="space-y-4">
                <p className="font-inter-tight text-tagline-1 font-normal text-secondary/60">
                  We use the Client and Inquiry Information we collect to:
                </p>
                <ul className="space-y-2.5">
                  {useInfoList.map((item) => (
                    <li key={item} className="font-inter-tight text-tagline-2 flex items-start gap-x-2 font-normal text-secondary/60 before:mt-2 before:block before:size-1.5 before:shrink-0 before:rounded-full before:bg-card before:content-['']">
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="font-inter-tight text-tagline-1 font-normal text-secondary">
                  We use the collected Device Information to:
                </p>
                <ul className="space-y-2.5">
                  {deviceInfoList.map((item) => (
                    <li key={item} className="font-inter-tight text-tagline-2 flex items-start gap-x-2 font-normal text-secondary/60 before:mt-2 before:block before:size-1.5 before:shrink-0 before:rounded-full before:bg-card before:content-['']">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </RevealAnimation>

          <RevealAnimation delay={0.6}>
            <div className="space-y-2">
              <h4 className="text-heading-5 font-normal text-secondary">
                Sharing your personal information
              </h4>
              <div className="space-y-4">
                <p className="font-inter-tight text-tagline-1 font-normal text-secondary/60">
                  We share your Personal Information with trusted third-party service providers to
                  help us operate effectively:
                </p>
                <ul className="space-y-2.5">
                  <li className="font-inter-tight text-tagline-2 flex items-start gap-x-2 font-normal text-secondary/60 before:mt-2 before:block before:size-1.5 before:shrink-0 before:rounded-full before:bg-card before:content-['']">
                    <span>
                      Google Analytics: To understand visitor interactions and optimize experience
                      (Learn more:{' '}
                      <a
                        href="https://policies.google.com/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-secondary"
                      >
                        Google Privacy Policy
                      </a>
                      )
                    </span>
                  </li>
                  <li className="font-inter-tight text-tagline-2 flex items-start gap-x-2 font-normal text-secondary/60 before:mt-2 before:block before:size-1.5 before:shrink-0 before:rounded-full before:bg-card before:content-['']">
                    Payment and invoicing providers (such as PayPal or Stripe) when processing
                    project payments
                  </li>
                  <li className="font-inter-tight text-tagline-2 flex items-start gap-x-2 font-normal text-secondary/60 before:mt-2 before:block before:size-1.5 before:shrink-0 before:rounded-full before:bg-card before:content-['']">
                    Project collaboration tools used to deliver your engagement, when necessary to
                    complete the work
                  </li>
                </ul>
              </div>
            </div>
          </RevealAnimation>

          <RevealAnimation delay={0.7}>
            <div className="space-y-2">
              <h4 className="text-heading-5 font-normal text-secondary">Do not track</h4>
              <p className="font-inter-tight text-tagline-1 font-normal text-secondary/60">
                Please note, we do not alter our Site&apos;s data collection practices when we detect
                a &quot;Do Not Track&quot; signal from your browser.
              </p>
            </div>
          </RevealAnimation>

          <RevealAnimation delay={0.8}>
            <div className="space-y-2">
              <h4 className="text-heading-5 font-normal text-secondary">Your rights</h4>
              <div className="space-y-4">
                <p className="font-inter-tight text-tagline-1 font-normal text-secondary/60">
                  If you are a resident of the European Economic Area (EEA):
                </p>
                <ul className="space-y-2.5">
                  <li className="font-inter-tight text-tagline-2 flex items-start gap-x-2 font-normal text-secondary/60 before:mt-2 before:block before:size-1.5 before:shrink-0 before:rounded-full before:bg-card before:content-['']">
                    You have the right to access, update, or delete your personal information.
                  </li>
                  <li className="font-inter-tight text-tagline-2 flex items-start gap-x-2 font-normal text-secondary/60 before:mt-2 before:block before:size-1.5 before:shrink-0 before:rounded-full before:bg-card before:content-['']">
                    <span>
                      If you wish to exercise these rights, please contact us at{' '}
                      <a href="mailto:support@Wambia Dezign.com" className="text-secondary">
                        support@Wambia Dezign.com
                      </a>
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </RevealAnimation>

          <RevealAnimation delay={0.9}>
            <div className="space-y-2">
              <h4 className="text-heading-5 font-normal text-secondary">Data retention</h4>
              <p className="font-inter-tight text-tagline-1 font-normal text-secondary/60">
                We retain Client and Inquiry Information for as long as needed to fulfill project
                obligations, maintain business records, and comply with legal requirements, unless
                you ask us to delete applicable information sooner.
              </p>
            </div>
          </RevealAnimation>

          <RevealAnimation delay={1}>
            <div className="space-y-2">
              <h4 className="text-heading-5 font-normal text-secondary">Minors</h4>
              <p className="font-inter-tight text-tagline-1 font-normal text-secondary/60">
                Our Site is not intended for individuals under the age of 18.
              </p>
            </div>
          </RevealAnimation>

          <RevealAnimation delay={1.1}>
            <div className="space-y-2">
              <h4 className="text-heading-5 font-normal text-secondary">Changes</h4>
              <p className="font-inter-tight text-tagline-1 font-normal text-secondary/60">
                We may update this Privacy Policy periodically to reflect changes to our practices or
                for other operational, legal, or regulatory reasons.
              </p>
            </div>
          </RevealAnimation>
        </div>
      </div>
    </section>
  );
};

export default Privacy;
