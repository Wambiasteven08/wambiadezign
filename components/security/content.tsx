import RevealAnimation from '@/components/animation/reveal-animation';

const checkPoints = [
  'Restricted access to project files, repos, and staging environments.',
  'NDA-backed engagements and clear data-handling policies on every project.',
  'Pre-launch security reviews, SSL setup, and vulnerability checks before go-live.',
];

const SecurityContent = () => {
  return (
    <section className="pb-16 lg:pb-20 xl:pb-28">
      <div className="main-container">
        <div className="mx-auto flex w-full max-w-[1100px] flex-col items-start gap-y-5 lg:flex-row lg:gap-x-5">
          <RevealAnimation delay={0.1}>
            <div className="sticky top-28 w-full max-w-[350px] space-y-2">
              <p className="text-secondary">Client trust comes first</p>
              <p>Project security</p>
            </div>
          </RevealAnimation>
          <div className="space-y-6">
            <RevealAnimation delay={0.2}>
              <div className="space-y-2">
                <h2 className="text-heading-5 font-normal">Client trust comes first</h2>
                <p>
                  Every Nexsas engagement is built on confidentiality and care. Your brand assets,
                  user data, and business information are protected from kickoff through handoff —
                  and beyond.
                </p>
              </div>
            </RevealAnimation>
            <RevealAnimation delay={0.3}>
              <div className="space-y-2">
                <h2 className="text-heading-5 font-normal">
                  Security built into every deliverable
                </h2>
                <p>
                  We follow secure development practices — encrypted credentials, access controls,
                  and code reviews on every project. Whether it&apos;s a marketing site or a custom
                  application, security is part of the build, not an afterthought.
                </p>
              </div>
            </RevealAnimation>
            <RevealAnimation delay={0.4}>
              <div>
                <h2 className="text-heading-5 mb-2 font-normal">
                  Our commitment to secure delivery
                </h2>
                <p>We protect your project through:</p>
                <ul className="mt-4 mb-6 space-y-3">
                  {checkPoints.map((point) => (
                    <li key={point} className="flex items-center gap-x-2">
                      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-secondary">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="10"
                          height="7"
                          viewBox="0 0 10 7"
                          fill="none"
                        >
                          <path
                            d="M4.31661 6.75605L9.74905 1.42144C10.0836 1.0959 10.0836 0.569702 9.74905 0.244158C9.41446 -0.081386 8.87363 -0.081386 8.53904 0.244158L3.7116 4.99012L1.46096 2.78807C1.12636 2.46253 0.585538 2.46253 0.250945 2.78807C-0.0836483 3.11362 -0.0836483 3.63982 0.250945 3.96536L3.1066 6.75605C3.27347 6.91841 3.49253 7 3.7116 7C3.93067 7 4.14974 6.91841 4.31661 6.75605Z"
                            className="fill-accent"
                          />
                        </svg>
                      </span>
                      <p className="text-secondary/80">{point}</p>
                    </li>
                  ))}
                </ul>
                <p>
                  Our delivery process aligns with industry best practices for web security,
                  privacy, and responsible data handling:
                </p>
              </div>
            </RevealAnimation>
            <RevealAnimation delay={0.5}>
              <div className="space-y-2">
                <h2 className="text-heading-5 font-normal">Transparency & trust</h2>
                <p>
                  You receive clear documentation on credentials, hosting access, and deployment
                  details at handoff. We keep you informed on how your project is protected at every
                  stage.
                </p>
              </div>
            </RevealAnimation>
            <RevealAnimation delay={0.6}>
              <div className="space-y-2">
                <h2 className="text-heading-5 font-normal">Secure infrastructure & deployment</h2>
                <p>
                  We deploy on trusted platforms with encrypted connections, automated backups, and
                  uptime monitoring. Your live site stays resilient — whether you&apos;re launching a
                  campaign or scaling traffic.
                </p>
              </div>
            </RevealAnimation>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecurityContent;
