import RevealAnimation from '@/components/animation/reveal-animation';
import ButtonPrimary from '@/components/shared/ui/button/button-primary';
import Link from 'next/link';

const terminationReasons = [
  'Abusive, defamatory, or malicious behavior towards Wambia Dezign staff or clients',
  'Spreading false information or misleading reviews',
  'Unauthorized access, credential sharing, or misuse of client materials',
  'Involvement in hacking, spamming, piracy, or illegal activities',
  'Non-payment or breach of an active service agreement',
];

const privacyUses = [
  'Responding to inquiries and delivering projects',
  'Client account and portal management',
  'Billing, invoicing, and payment support',
  'Security, fraud prevention, and legal compliance',
];

const Terms = () => {
  return (
    <section className="pt-[120px] pb-14 md:pb-16 lg:pt-[160px] lg:pb-[88px] xl:pb-[200px]">
      <div className="main-container">
        <RevealAnimation delay={0.3}>
          <div className="space-y-3">
            <h2>Terms & conditions</h2>
            <div className="space-y-7">
              <p>
                This site, Wambia Dezign.com (hereafter referred to as Wambia Dezign, site, or website) is owned
                and operated by Wambia Dezign Technologies LLC (hereafter referred to as Wambia Dezign, we, or
                company).
              </p>
              <p>
                Please carefully read, review, and understand our Terms and Conditions before using
                this website or engaging Wambia Dezign for digital agency services. Your access to and use
                of this website indicates that you accept and agree to be bound by these terms and
                conditions.
              </p>
              <p>
                If you do not agree with these terms, you should leave the site immediately and not
                use any of the materials or services available here.
              </p>
            </div>
          </div>
        </RevealAnimation>

        <article className="mt-10 space-y-10 md:mt-14 md:space-y-14">
          <RevealAnimation delay={0.4}>
            <div className="space-y-2">
              <h3 className="text-heading-5 text-secondary font-normal">
                1. Limitation of liability
              </h3>
              <div className="space-y-6">
                <p className="font-inter-tight text-tagline-1 text-secondary/60 font-normal">
                  Under no circumstances shall Wambia Dezign be liable for any direct, indirect,
                  incidental, special, or consequential damages, including but not limited to loss
                  of data, profits, or business interruption, arising out of the use, or inability
                  to use, the materials on this site or the results of any agency services, even if
                  Wambia Dezign or an authorized representative has been advised of the possibility of such
                  damages.
                </p>
                <p className="font-inter-tight text-tagline-1 text-secondary/60 font-normal">
                  If your use of materials from this site or reliance on project deliverables
                  results in the need for servicing, repair, or correction of equipment or data, you
                  assume all associated costs.
                </p>
              </div>
            </div>
          </RevealAnimation>

          <RevealAnimation delay={0.5}>
            <div className="space-y-2">
              <h3 className="text-heading-5 text-secondary font-normal">2. Website use</h3>
              <div className="space-y-6">
                <p className="font-inter-tight text-tagline-1 text-secondary/60 font-normal">
                  You may browse this website and use its demo content for evaluation purposes.
                  Unless otherwise agreed in writing, you may not copy, redistribute, resell, or
                  republish site materials, template assets, or agency portfolio work without our
                  permission.
                </p>
                <p className="font-inter-tight text-tagline-1 text-secondary/60 font-normal">
                  Demo pages, forms, and client portal screens in this ThemeForest template are
                  provided for presentation purposes. They do not create a live service relationship
                  until a separate project agreement is signed.
                </p>
              </div>
            </div>
          </RevealAnimation>

          <RevealAnimation delay={0.6}>
            <div className="space-y-2">
              <h3 className="text-heading-5 text-secondary font-normal">3. Service engagements</h3>
              <div className="space-y-6">
                <p className="font-inter-tight text-tagline-1 text-secondary/60 font-normal">
                  Wambia Dezign provides design, development, branding, and related digital services
                  through written proposals, statements of work, or service agreements. Scope,
                  timelines, fees, and deliverables are defined in those documents and take
                  precedence over general website content.
                </p>
                <p className="font-inter-tight text-tagline-1 text-secondary/60 font-normal">
                  Deposits, milestones, and final payments are due according to the agreed schedule.
                  Late or missed payments may pause work, delay delivery, or result in suspension of
                  client portal access until the account is current.
                </p>
              </div>
            </div>
          </RevealAnimation>

          <RevealAnimation delay={0.6}>
            <div className="space-y-2">
              <h3 className="text-heading-5 text-secondary font-normal">
                4. Intellectual property
              </h3>
              <div className="space-y-6">
                <p className="font-inter-tight text-tagline-1 text-secondary/60 font-normal">
                  Unless otherwise stated in your project agreement, Wambia Dezign retains ownership of
                  pre-existing tools, frameworks, code libraries, processes, and creative concepts
                  used to produce your deliverables.
                </p>
                <p className="font-inter-tight text-tagline-1 text-secondary/60 font-normal">
                  Upon full payment, clients receive the usage rights defined in their contract for
                  final approved deliverables. Wambia Dezign may display completed work in its portfolio,
                  case studies, and marketing materials unless a confidentiality agreement states
                  otherwise.
                </p>
                <p className="font-inter-tight text-tagline-1 text-secondary/60 font-normal">
                  Client-provided assets remain the property of the client. You represent that you
                  have the rights to share any materials, content, or brand assets supplied for your
                  project.
                </p>
              </div>
            </div>
          </RevealAnimation>

          <RevealAnimation delay={0.3}>
            <div className="space-y-2">
              <h3 className="text-heading-5 text-secondary font-normal">
                5. Revisions, cancellations, and refunds
              </h3>
              <div className="space-y-6">
                <p className="font-inter-tight text-tagline-1 text-secondary/60 font-normal">
                  Revision rounds, change requests, and cancellation terms are governed by your
                  signed proposal or statement of work. Because agency work is custom and
                  time-based, refunds are handled on a case-by-case basis according to work
                  completed, expenses incurred, and the terms of your agreement.
                </p>
                <p className="font-inter-tight text-tagline-1 text-secondary/60 font-normal">
                  If you have questions about an active engagement or billing issue, contact our
                  team before disputing a charge so we can resolve it promptly.
                </p>
              </div>
            </div>
          </RevealAnimation>

          <RevealAnimation delay={0.5}>
            <div className="space-y-2">
              <h3 className="text-heading-5 text-secondary font-normal">6. Service warranty</h3>
              <p className="font-inter-tight text-tagline-1 text-secondary/60 font-normal">
                Wambia Dezign delivers services with professional care and in line with agreed
                specifications. Unless expressly included in your contract, we do not guarantee
                compatibility with every browser, device, third-party plugin, hosting environment,
                or external system. Before starting a project, you may review relevant examples or
                discuss technical requirements with our team.
              </p>
            </div>
          </RevealAnimation>

          <RevealAnimation delay={0.6}>
            <div className="space-y-2">
              <h3 className="text-heading-5 text-secondary font-normal">
                7. Account termination and suspension
              </h3>
              <div className="space-y-4">
                <p className="font-inter-tight text-tagline-1 text-secondary/60 font-normal">
                  Wambia Dezign reserves the right to suspend or terminate any client portal or website
                  account without prior notice for reasons including but not limited to:
                </p>
                <ul className="space-y-2.5">
                  {terminationReasons.map((reason) => (
                    <li
                      key={reason}
                      className="font-inter-tight text-tagline-2 text-secondary/60 before:bg-card flex items-start gap-x-2 font-normal before:mt-2 before:block before:size-1.5 before:shrink-0 before:rounded-full before:content-['']"
                    >
                      {reason}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </RevealAnimation>

          <RevealAnimation delay={0.3}>
            <div className="space-y-2">
              <h3 className="text-heading-5 text-secondary font-normal">8. Privacy policy</h3>
              <div className="space-y-4">
                <p className="font-inter-tight text-tagline-1 text-secondary/60 font-normal">
                  We value your privacy. Wambia Dezign does not sell, rent, or share your personal
                  information with third parties for their own marketing. Your data is used solely
                  for purposes such as:
                </p>
                <ul className="space-y-2.5">
                  {privacyUses.map((use) => (
                    <li
                      key={use}
                      className="font-inter-tight text-tagline-2 text-secondary/60 before:bg-card flex items-start gap-x-2 font-normal before:mt-2 before:block before:size-1.5 before:shrink-0 before:rounded-full before:content-['']"
                    >
                      {use}
                    </li>
                  ))}
                </ul>
                <p className="font-inter-tight text-tagline-1 text-secondary/60 font-normal">
                  By using Wambia Dezign services, you consent to the collection and use of your data as
                  described in our Privacy Policy.
                </p>
              </div>
            </div>
          </RevealAnimation>

          <RevealAnimation delay={0.4}>
            <div>
              <Link href="/privacy-policy">
                <ButtonPrimary text="Learn more about our privacy policy" />
              </Link>
            </div>
          </RevealAnimation>
        </article>
      </div>
    </section>
  );
};

export default Terms;
