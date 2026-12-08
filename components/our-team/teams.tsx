import RevealAnimation from '@/components/animation/reveal-animation';
import Badge from '@/components/shared/ui/badge/badge';
import TeamCard from '@/components/shared/ui/card/team-card';
import type { TeamDetail } from '@/interface';
import { cn } from '@/utils/cn';
import getMarkDownData from '@/utils/getMarkDownData';

interface TeamsProps {
  title?: string;
  description?: string;
  className?: string;
  limit?: number;
}

const Teams = ({
  title = 'The creative minds behind Wambia Dezign',
  description = 'Designers, developers, strategists, and marketers working together to build brands and digital experiences that perform.',
  className,
  limit,
}: TeamsProps) => {
  const team = getMarkDownData<TeamDetail>('data/team', false, 'order').slice(0, limit);

  return (
    <section
      className={cn(
        'pt-14 pb-14 md:pt-16 md:pb-16 lg:pt-[88px] lg:pb-[88px] xl:pt-[180px] xl:pb-[100px]',
        className
      )}
    >
      <div className="main-container space-y-[70px]">
        <div className="space-y-5 text-center">
          <RevealAnimation delay={0.1}>
            <div className="flex items-center justify-center">
              <Badge text="Our team" />
            </div>
          </RevealAnimation>
          <div className="mx-auto max-w-[620px] space-y-3">
            <RevealAnimation delay={0.2}>
              <h2>{title}</h2>
            </RevealAnimation>
            <RevealAnimation delay={0.3}>
              <p>{description}</p>
            </RevealAnimation>
          </div>
        </div>
        <div className="grid grid-cols-12 max-sm:gap-y-8 sm:gap-5 md:gap-8">
          {team.map((member, index) => (
            <RevealAnimation
              key={member.slug}
              delay={0.4 + index * 0.1}
              asChild={false}
              className="col-span-12 sm:col-span-6 lg:col-span-4"
            >
              <TeamCard member={member} />
            </RevealAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Teams;
