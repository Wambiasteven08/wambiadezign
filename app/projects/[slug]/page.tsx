import ProjectDetailsContent from '@/components/project-details/content';
import ProjectDetailsHero from '@/components/project-details/hero';
import type { ProjectDetail } from '@/interface';
import { generateMetadata as buildMeta } from '@/utils/generateMetaData';
import getMarkDownContent from '@/utils/getMarkDownContent';
import getMarkDownData from '@/utils/getMarkDownData';
import type { Metadata } from 'next';

export async function generateStaticParams() {
  const projects = getMarkDownData<ProjectDetail>('data/projects', false, 'order');
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const slug = (await params).slug;
  const doc = getMarkDownContent('data/projects/', slug);
  const data = doc.data as Partial<ProjectDetail>;
  const title = data.title ? `${data.title} || Wambia Dezign` : 'Project Details || Wambia Dezign';

  return buildMeta(title, data.excerpt);
}

const ProjectDetailsPage = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const slug = (await params).slug;
  const doc = getMarkDownContent('data/projects/', slug);
  const data = doc.data as Partial<ProjectDetail>;

  return (
    <div className="bg-background-13">
      <ProjectDetailsHero data={data} />
      <ProjectDetailsContent data={data} content={doc.content} />
    </div>
  );
};

export default ProjectDetailsPage;
