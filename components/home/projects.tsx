import RevealAnimation from '@/components/animation/reveal-animation';
import TextReveal from '@/components/animation/text-reveal';
import ProjectSpotlightGrid from '@/components/home/project-spotlight-grid';
import Badge from '@/components/shared/ui/badge/badge';
import ButtonWhite from '@/components/shared/ui/button/button-white';
import type { ProjectDetail } from '@/interface';
import getMarkDownData from '@/utils/getMarkDownData';
import Link from 'next/link';

const Projects = () => {
  const projects = getMarkDownData<ProjectDetail>('data/projects', false, 'order').filter(
    (project) => project.showHomePage
  );

  return (
    <section className="py-18 md:py-28 xl:py-39">
      <div className="main-container">
        <div className="space-y-8 md:space-y-18">
          <div className="space-y-7 md:space-y-14">
            <div className="space-y-5 text-center">
              <RevealAnimation delay={0.1}>
                <div className="flex items-center justify-center">
                  <Badge text="PROJECTS" />
                </div>
              </RevealAnimation>
              <div className="space-y-3">
                <TextReveal delay={0.2}>
                  <h2>Where ideas become experiences</h2>
                </TextReveal>
                <TextReveal delay={0.3}>
                  <p className="mx-auto max-w-[755px]">
                    Every project you see here is built with one goal—performance. From concept to
                    launch, we focus on delivering solutions that drive engagement, conversions, and
                    growth.
                  </p>
                </TextReveal>
              </div>
            </div>

            <RevealAnimation delay={0.3}>
              <div className="flex shrink-0 items-center justify-center">
                <Link href="/projects" className="w-auto max-w-full md:w-auto">
                  <ButtonWhite text="View All Projects" className="w-full" />
                </Link>
              </div>
            </RevealAnimation>
          </div>

          <RevealAnimation delay={0.5}>
            <div>
              <ProjectSpotlightGrid projects={projects} />
            </div>
          </RevealAnimation>
        </div>
      </div>
    </section>
  );
};

export default Projects;
