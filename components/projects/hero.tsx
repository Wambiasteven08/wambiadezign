import RevealAnimation from '@/components/animation/reveal-animation';
import { TextReveal } from '@/components/animation/text-reveal';
import ButtonPrimary from '@/components/shared/ui/button/button-primary';
import Link from 'next/link';

const ProjectsHero = () => {
  return (
    <section
      className="relative overflow-hidden pt-36 xl:pt-40 2xl:pt-50"
      aria-label="projects hero section"
    >
      <div className="main-container relative z-10">
        <div className="mb-10 text-center lg:mb-20 xl:mb-28">
          <TextReveal>
            <h1 className="inline-block">
              Client work that drives <span className="text-secondary/40">measurable growth</span>
            </h1>
          </TextReveal>
          <TextReveal delay={0.2}>
            <p className="mx-auto mt-3 mb-14 max-w-xl">
              Explore how Wambia Dezign partners with brands on design, development, and marketing—from
              product redesigns and ecommerce rebuilds to growth campaigns that convert.
            </p>
          </TextReveal>
          <RevealAnimation delay={0.3}>
            <div className="text-center">
              <Link href="/contact" className="inline-flex">
                <ButtonPrimary text="Start your project" />
              </Link>
            </div>
          </RevealAnimation>
        </div>
      </div>
    </section>
  );
};

export default ProjectsHero;
