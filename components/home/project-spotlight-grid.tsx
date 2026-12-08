'use client';

import ProjectCard from '@/components/shared/ui/card/project-card';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import type { ProjectDetail } from '@/interface';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef, type MouseEvent } from 'react';

gsap.registerPlugin(useGSAP);

const TILT_MAX = 9;

interface ProjectSpotlightGridProps {
  projects: ProjectDetail[];
}

const ProjectSpotlightGrid = ({ projects }: ProjectSpotlightGridProps) => {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const canHover = useMediaQuery('(hover: hover) and (pointer: fine)');

  useGSAP(() => {
    cardRefs.current.forEach((card) => {
      if (card) {
        gsap.set(card, { transformPerspective: 900, transformStyle: 'preserve-3d' });
      }
    });
  });

  const handleMove = (index: number, event: MouseEvent<HTMLDivElement>) => {
    const card = cardRefs.current[index];
    if (!card || !canHover) return;

    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    gsap.to(card, {
      rotateY: (x - 0.5) * TILT_MAX * 2,
      rotateX: (0.5 - y) * TILT_MAX * 2,
      duration: 0.35,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  const handleEnter = (index: number) => {
    if (!canHover) return;

    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      gsap.to(card, {
        scale: idx === index ? 1 : 0.96,
        opacity: idx === index ? 1 : 0.5,
        duration: 0.7,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    });
  };

  const handleLeave = (index: number) => {
    if (!canHover) return;

    const card = cardRefs.current[index];
    if (card) {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.45,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }

    cardRefs.current.forEach((sibling) => {
      if (sibling) {
        gsap.to(sibling, {
          scale: 1,
          opacity: 1,
          duration: 0.7,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    });
  };

  return (
    <div className="mx-5 grid grid-cols-12 items-start justify-center gap-y-6 md:gap-6 [&>:nth-child(6n)>div]:h-[370px] [&>:nth-child(6n+1)>div]:h-[370px] [&>:nth-child(6n+2)>div]:h-[450px] [&>:nth-child(6n+3)>div]:h-[280px] [&>:nth-child(6n+4)>div]:h-[450px] [&>:nth-child(6n+5)>div]:h-[280px] xl:[&>:nth-child(6n)>div]:h-[400px] xl:[&>:nth-child(6n+1)>div]:h-[400px] xl:[&>:nth-child(6n+2)>div]:h-[550px] xl:[&>:nth-child(6n+3)>div]:h-[300px] xl:[&>:nth-child(6n+4)>div]:h-[550px] xl:[&>:nth-child(6n+5)>div]:h-[300px]">
      {projects.map((project, index) => (
        <div
          key={project.slug}
          className="col-span-12 md:col-span-6 lg:col-span-4"
          onMouseMove={(event) => handleMove(index, event)}
          onMouseEnter={() => handleEnter(index)}
          onMouseLeave={() => handleLeave(index)}
        >
          <ProjectCard
            project={project}
            ref={(node) => {
              cardRefs.current[index] = node;
            }}
          />
        </div>
      ))}
    </div>
  );
};

export default ProjectSpotlightGrid;
