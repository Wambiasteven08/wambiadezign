import RevealAnimation from '@/components/animation/reveal-animation';
import { TextReveal } from '@/components/animation/text-reveal';
import ProcessExpand from '@/components/home/process-expand';
import Badge from '@/components/shared/ui/badge/badge';
import ButtonPrimary from '@/components/shared/ui/button/button-primary';
import Link from 'next/link';

const Process = () => {
  return (
    <section className="bg-surface py-18 md:py-28 xl:py-39">
      <div className="main-container">
        <div className="space-y-10 xl:space-y-18">
          <div className="space-y-5">
            <RevealAnimation delay={0.1}>
              <div className="text-center lg:inline-block lg:text-left">
                <Badge text="PROCESS" />
              </div>
            </RevealAnimation>

            <div className="flex flex-col items-center gap-y-5 lg:flex-row lg:items-start lg:gap-x-14 lg:gap-y-0">
              <TextReveal delay={0.2}>
                <h2 className="max-w-172.75 text-center lg:text-left">
                  From concept to conversion— a process built for real results
                </h2>
              </TextReveal>

              <div className="flex max-w-135.75 flex-col items-center gap-y-8 lg:items-start">
                <TextReveal delay={0.3}>
                  <p className="w-full max-w-135.75 text-center lg:text-left">
                    Our goal is not just to deliver a finished product, but to create an experience
                    that connects with users, performs flawlessly, and drives measurable growth for
                    your business.
                  </p>
                </TextReveal>
                <RevealAnimation delay={0.4}>
                  <div className="inline-block w-[80%] shrink-0 md:w-auto">
                    <Link href="/process">
                      <ButtonPrimary text="Get started" className="w-full" />
                    </Link>
                  </div>
                </RevealAnimation>
              </div>
            </div>
          </div>

          <ProcessExpand />
        </div>
      </div>
    </section>
  );
};

export default Process;
