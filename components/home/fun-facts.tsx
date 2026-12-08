import RevealAnimation from '@/components/animation/reveal-animation';
import TextReveal from '@/components/animation/text-reveal';
import FunFactsGrid from '@/components/home/fun-facts-grid';
import Badge from '@/components/shared/ui/badge/badge';
import ButtonPrimary from '@/components/shared/ui/button/button-primary';
import Link from 'next/link';

const FunFacts = () => {
  return (
    <section className="py-18 md:py-28 xl:py-39">
      <div className="main-container">
        <div className="space-y-8 md:space-y-18">
          <div className="space-y-7 md:space-y-14">
            <div className="space-y-5 text-center">
              <RevealAnimation delay={0.1}>
                <div className="flex items-center justify-center">
                  <Badge text="FUN FACTS" />
                </div>
              </RevealAnimation>
              <div className="space-y-3">
                <TextReveal delay={0.2}>
                  <h2>Driven by results, backed by numbers</h2>
                </TextReveal>
                <TextReveal delay={0.3}>
                  <p className="mx-auto max-w-[755px]">
                    Every number you see here represents more than just data—it reflects real work,
                    real clients, and real results. From successful project deliveries to measurable
                    growth and client satisfaction
                  </p>
                </TextReveal>
              </div>
            </div>

            <RevealAnimation delay={0.3}>
              <div className="flex shrink-0 items-center justify-center">
                <Link href="/projects" className="w-[80%] md:w-auto">
                  <ButtonPrimary text="View All Projects" className="w-full" />
                </Link>
              </div>
            </RevealAnimation>
          </div>

          <FunFactsGrid />
        </div>
      </div>
    </section>
  );
};

export default FunFacts;
