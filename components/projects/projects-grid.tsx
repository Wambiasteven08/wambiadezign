import RevealAnimation from '@/components/animation/reveal-animation';
import type { ProjectDetail } from '@/interface';
import Image from 'next/image';
import Link from 'next/link';

interface ProjectsGridProps {
  projects: ProjectDetail[];
}

const ProjectsGrid = ({ projects }: ProjectsGridProps) => {
  return (
    <section className="overflow-hidden py-24 xl:py-32 2xl:py-39" aria-label="projects grid">
      <div className="main-container">
        <div className="grid grid-cols-12 gap-y-8 *:col-span-12 md:gap-x-8 md:*:col-span-6 lg:[&>*:nth-child(4n+1)]:col-span-5 lg:[&>*:nth-child(4n+2)]:col-span-7 lg:[&>*:nth-child(4n+3)]:col-span-7 lg:[&>*:nth-child(4n+4)]:col-span-5">
          {projects.map((project, index) => (
            <RevealAnimation key={project.slug} delay={0.1 + index * 0.05} asChild={false}>
              <div className="w-full">
                <Link
                  href={`/projects/${project.slug}`}
                  className="border-stroke-1 group block overflow-hidden rounded-md border"
                >
                  <figure className="relative h-[350px] w-full overflow-hidden rounded-t-md transition-all duration-500 ease-in-out group-hover:scale-105 md:h-100 lg:h-125">
                    <Image
                      src={project.heroImage}
                      alt={project.title}
                      fill
                      sizes="(min-width: 1024px) 58vw, (min-width: 768px) 50vw, 100vw"
                      className="size-full object-cover transition-all duration-500 ease-in-out group-hover:scale-105"
                    />
                  </figure>
                  <div className="space-y-1 px-10.5 py-8 text-center">
                    <h3 className="text-heading-6 lg:text-heading-5 line-clamp-1 font-normal">
                      {project.title}
                    </h3>
                    <p className="text-tagline-2 text-secondary/50 mx-auto line-clamp-2 w-full max-w-[416px] font-normal">
                      {project.excerpt}
                    </p>
                  </div>
                </Link>
              </div>
            </RevealAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsGrid;
