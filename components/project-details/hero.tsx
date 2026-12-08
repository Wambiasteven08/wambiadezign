import RevealAnimation from '@/components/animation/reveal-animation';
import { TextReveal } from '@/components/animation/text-reveal';
import ButtonPrimary from '@/components/shared/ui/button/button-primary';
import type { ProjectDetail } from '@/interface';
import Image from 'next/image';
import Link from 'next/link';

interface ProjectDetailsHeroProps {
  data: Partial<ProjectDetail>;
}

const ProjectDetailsHero = ({ data }: ProjectDetailsHeroProps) => {
  return (
    <section
      className="relative overflow-hidden pt-32 xl:pt-40 2xl:pt-50"
      aria-label="project details hero"
    >
      <div className="main-container relative z-10">
        <div className="mb-20 text-center xl:mb-28">
          <TextReveal>
            <h1 className="inline-block">
              {data.title}{' '}
              {data.titleItalic ? (
                <>
                  <br className="block sm:hidden" />
                  <span className="text-secondary/40">{data.titleItalic}</span>
                </>
              ) : null}
            </h1>
          </TextReveal>
          <TextReveal delay={0.2}>
            <p className="mx-auto mt-3 mb-14 max-w-xl">{data.excerpt}</p>
          </TextReveal>
          <RevealAnimation delay={0.3}>
            <div className="text-center">
              <Link href="/contact" className="inline-flex">
                <ButtonPrimary text="Start your project" />
              </Link>
            </div>
          </RevealAnimation>
        </div>
        {data.heroImage ? (
          <RevealAnimation delay={0.4} asChild={false}>
            <figure className="relative mt-24 h-[380px] overflow-hidden rounded-[10px] md:h-[450px] lg:h-[650px] 2xl:mt-39">
              <Image
                src={data.heroImage}
                alt={data.title ?? 'Project details'}
                fill
                priority
                sizes="(min-width: 1280px) 1200px, 100vw"
                className="size-full object-cover"
              />
            </figure>
          </RevealAnimation>
        ) : null}
      </div>
    </section>
  );
};

export default ProjectDetailsHero;
