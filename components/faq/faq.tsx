import RevealAnimation from '@/components/animation/reveal-animation';
import FaqTabs from '@/components/faq/faq-tabs';
import Badge from '@/components/shared/ui/badge/badge';

const Faq = () => {
  return (
    <section className="pt-32 pb-[100px] sm:pt-36 md:pt-42 xl:pt-[180px]">
      <div className="main-container">
        <div className="space-y-5 text-center">
          <RevealAnimation delay={0.2}>
            <div className="flex items-center justify-center">
              <Badge text="FAQ" />
            </div>
          </RevealAnimation>
          <div className="space-y-3 text-center">
            <RevealAnimation delay={0.3}>
              <h2>Questions about working with Wambia Dezign</h2>
            </RevealAnimation>
            <RevealAnimation delay={0.4}>
              <p className="mx-auto max-w-[600px]">
                Find answers about our process, timelines, retainers, and deliverables. Can&apos;t
                find what you need? Reach out and we&apos;ll get back to you within one business day.
              </p>
            </RevealAnimation>
          </div>
        </div>

        <FaqTabs />
      </div>
    </section>
  );
};

export default Faq;
