import ProjectsHero from '@/components/projects/hero';
import ProjectsGrid from '@/components/projects/projects-grid';
import WhyUs from '@/components/projects/why-us';
import Cta from '@/components/shared/cta';
import type { ProjectDetail } from '@/interface';
import { generateMetadata } from '@/utils/generateMetaData';
import getMarkDownData from '@/utils/getMarkDownData';
import type { Metadata } from 'next';

export const metadata: Metadata = generateMetadata(
  'Projects || Wambia Dezign',
  'Explore how Wambia Dezign partners with brands on design, development, and marketing—from product redesigns and ecommerce rebuilds to campaigns that convert.'
);

const ProjectsPage = () => {
  const projects = getMarkDownData<ProjectDetail>('data/projects', false, 'order');

  return (
    <div className="bg-background-13">
      <ProjectsHero />
      <ProjectsGrid projects={projects} />
      <WhyUs />
      <Cta />
    </div>
  );
};

export default ProjectsPage;
