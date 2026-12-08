import RevealAnimation from '@/components/animation/reveal-animation';
import TextReveal from '@/components/animation/text-reveal';
import StatCards from '@/components/home/stat-cards';
import Badge from '@/components/shared/ui/badge/badge';
import ButtonPrimary from '@/components/shared/ui/button/button-primary';
import { statCards } from '@/data/stat-cards';
import Link from 'next/link';

const TrustedByClients = () => {
  return (
    <section className="py-18 md:py-28 xl:py-39">
      <div className="main-container">
        <div className="space-y-8 md:space-y-18">
          <div className="space-y-8">
            <div className="space-y-5">
              <RevealAnimation delay={0.1}>
                <div>
                  <Badge text="Trusted by Clients" />
                </div>
              </RevealAnimation>
              <div className="space-y-3 text-center">
                <TextReveal delay={0.2}>
                  <h2>Trusted by forward-thinking companies</h2>
                </TextReveal>
                <TextReveal delay={0.3}>
                  <p className="mx-auto max-w-[600px]">
                    From startups to growing businesses, our clients trust us to deliver solutions
                    that drive real impact, not just visuals.
                  </p>
                </TextReveal>
              </div>
            </div>

            <RevealAnimation delay={0.4}>
              <div className="flex shrink-0 items-center justify-center">
                <Link href="/testimonials" className="w-[80%] md:w-auto">
                  <ButtonPrimary text="View All Reviews" className="w-full" />
                </Link>
              </div>
            </RevealAnimation>
          </div>

          <StatCards items={statCards} />
        </div>
      </div>
    </section>
  );
};

export default TrustedByClients;
