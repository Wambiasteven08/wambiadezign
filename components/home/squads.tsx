import RevealAnimation from '@/components/animation/reveal-animation';
import TextReveal from '@/components/animation/text-reveal';
import SquadCard from '@/components/home/squad-card';
import SquadCards from '@/components/home/squad-cards';
import Badge from '@/components/shared/ui/badge/badge';
import ButtonWhite from '@/components/shared/ui/button/button-white';
import type { TeamDetail } from '@/interface';
import { cn } from '@/utils/cn';
import getMarkDownData from '@/utils/getMarkDownData';
import Link from 'next/link';

const Squads = () => {
  const members = getMarkDownData<TeamDetail>('data/team', false, 'order').filter(
    (member) => member.showHomePage
  );

  return (
    <section className="py-18 md:py-28 xl:py-39">
      <div className="main-container">
        <div className="space-y-8 md:space-y-18">
          <div className="space-y-8">
            <div className="space-y-5">
              <RevealAnimation delay={0.1}>
                <div>
                  <Badge text="Squad" />
                </div>
              </RevealAnimation>
              <div className="space-y-3 text-center">
                <TextReveal delay={0.2}>
                  <h2>The people who make it happen</h2>
                </TextReveal>
                <TextReveal delay={0.3}>
                  <p className="mx-auto max-w-[600px]">
                    Each member of our team brings deep expertise and a shared focus— building
                    solutions that are not only beautiful but built to perform.
                  </p>
                </TextReveal>
              </div>
            </div>

            <RevealAnimation delay={0.3}>
              <div className="flex shrink-0 items-center justify-center">
                <Link href="/team" className="w-auto max-w-full md:w-auto">
                  <ButtonWhite text="View All Members" className="w-full" />
                </Link>
              </div>
            </RevealAnimation>
          </div>

          <SquadCards members={members} />

          <div className="block lg:hidden">
            <div className="grid grid-cols-12 justify-items-center gap-y-6 md:gap-6">
              {members.map((member, index) => (
                <div
                  key={member.slug}
                  className={cn(
                    'col-span-12 md:col-span-6',
                    index === members.length - 1 && 'md:col-start-4'
                  )}
                >
                  <RevealAnimation delay={0.1 * (index + 1)}>
                    <SquadCard member={member} variant="mobile" />
                  </RevealAnimation>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Squads;
