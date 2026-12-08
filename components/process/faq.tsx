import RevealAnimation from '@/components/animation/reveal-animation';
import CardAccordion from '@/components/shared/card-accordion';
import Badge from '@/components/shared/ui/badge/badge';
import { processFaqs } from '@/data/process-faqs';

const ProcessFaq = () => {
  return (
    <section className="pt-[50px] pb-[100px] md:pt-[100px] md:pb-[200px]">
      <div className="main-container">
        <div className="mx-auto mb-[70px] max-w-[620px] space-y-5 text-center">
          <RevealAnimation delay={0.1}>
            <div className="flex items-center justify-center">
              <Badge text="FAQ" />
            </div>
          </RevealAnimation>
          <div className="space-y-3">
            <RevealAnimation delay={0.2}>
              <h2>Commonly asked questions</h2>
            </RevealAnimation>
            <RevealAnimation delay={0.3}>
              <p>
                Common questions about how Wambia Dezign works with clients — from kickoff to launch and
                beyond.
              </p>
            </RevealAnimation>
          </div>
        </div>
        <RevealAnimation delay={0.4}>
          <div>
            <CardAccordion items={processFaqs} className="max-w-full sm:max-w-[850px]" />
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
};

export default ProcessFaq;
