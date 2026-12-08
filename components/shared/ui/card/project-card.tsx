import type { ProjectDetail } from '@/interface';
import { cn } from '@/utils/cn';
import Image from 'next/image';
import Link from 'next/link';
import { forwardRef } from 'react';

interface ProjectCardProps {
  project: ProjectDetail;
  className?: string;
}

const ProjectCard = forwardRef<HTMLDivElement, ProjectCardProps>(
  function ProjectCard({ project, className }, ref) {
    const href = `/projects/${project.slug}`;
    const image = project.image ?? project.heroImage;
    const imageAlt = project.imageAlt ?? `${project.title} project image`;

    return (
      <div
        ref={ref}
        data-spotlight-card
        className={cn(
          'relative w-full overflow-hidden rounded-xl will-change-transform',
          className
        )}
      >
        <Link href={href} className="relative block size-full">
          <figure className="relative size-full overflow-hidden">
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              className="size-full object-cover"
            />
          </figure>

          <div className="pointer-events-none absolute inset-0 select-none bg-[linear-gradient(180deg,rgba(0,0,0,0)_50%,rgba(0,0,0,0.5)_75.12%,#000_99.96%)]" />

          <div className="absolute bottom-6 left-6 z-10 flex items-center gap-x-4">
            <h3 className="text-heading-5 text-white">{project.title}</h3>
            <p className="text-tagline-2 text-white">{project.excerpt}</p>
          </div>
        </Link>
      </div>
    );
  }
);

export default ProjectCard;
