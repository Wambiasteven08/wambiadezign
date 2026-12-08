import RevealAnimation from '@/components/animation/reveal-animation';
import {
  ProjectClientIcon,
  ProjectDurationIcon,
  ProjectLocationIcon,
  ProjectServicesIcon,
  ProjectYearIcon,
} from '@/components/shared/icons';
import type { IconComponent, ProjectDetail } from '@/interface';
import quoteGradient from '@/public/images/gradient/opai-34.png';
import beforeAfterGradient from '@/public/images/gradient/opai-38.jpg';
import { cn } from '@/utils/cn';
import Image from 'next/image';
import ReactMarkdown from 'react-markdown';
import rehypeSlug from 'rehype-slug';

const DETAIL_META: { key: keyof ProjectDetail['details']; label: string; Icon: IconComponent }[] = [
  { key: 'client', label: 'Client', Icon: ProjectClientIcon },
  { key: 'year', label: 'Year', Icon: ProjectYearIcon },
  { key: 'services', label: 'Services', Icon: ProjectServicesIcon },
  { key: 'location', label: 'Location', Icon: ProjectLocationIcon },
  { key: 'duration', label: 'Duration', Icon: ProjectDurationIcon },
];

interface ProjectDetailsContentProps {
  data: Partial<ProjectDetail>;
  content: string;
}

const ProjectDetailsContent = ({ data, content }: ProjectDetailsContentProps) => {
  const details = data.details;
  const before = data.before ?? [];
  const after = data.after ?? [];
  const testimonial = data.testimonial;

  return (
    <section className="overflow-hidden pt-[70px] pb-39" aria-label="project details content">
      <div className="main-container">
        <div className="flex flex-col items-start justify-center gap-y-14 xl:flex-row xl:gap-x-14 2xl:gap-x-25">
          <div className="min-w-0 flex-1 space-y-[70px]">
            {content ? (
              <RevealAnimation delay={0.1} asChild={false}>
                <div className="project-details-markdown">
                  <ReactMarkdown rehypePlugins={[rehypeSlug]}>{content}</ReactMarkdown>
                </div>
              </RevealAnimation>
            ) : null}

            {before.length > 0 || after.length > 0 ? (
              <RevealAnimation delay={0.2} asChild={false}>
                <div className="relative overflow-hidden rounded-lg p-6">
                  <figure className="absolute inset-0 size-full">
                    <Image src={beforeAfterGradient} alt="" fill className="object-cover" />
                  </figure>
                  <div className="relative z-10 flex w-full flex-col gap-y-5 md:flex-row md:items-stretch md:gap-x-6">
                    <div className="min-w-0 flex-1">
                      <div className="border-stroke-1 h-full rounded-sm border bg-surface/90 px-6 py-8">
                        <p className="text-heading-5 mb-8 font-normal">Before</p>
                        <ul className="text-tagline-2 text-secondary/60 list-inside list-disc space-y-4 font-normal">
                          {before.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="border-stroke-1 h-full rounded-sm border bg-surface/90 px-6 py-8">
                        <p className="text-heading-5 mb-8 font-normal">After</p>
                        <ul className="text-tagline-2 text-secondary/60 list-inside list-disc space-y-4 font-normal">
                          {after.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </RevealAnimation>
            ) : null}

            {testimonial ? (
              <RevealAnimation delay={0.3} asChild={false}>
                <div>
                  <h2 className="text-heading-6 lg:text-heading-5 mb-6 font-normal">
                    Client Feedback:
                  </h2>
                  <div className="relative min-h-[238px] overflow-hidden rounded-lg p-8">
                    <figure className="absolute inset-0 size-full">
                      <Image src={quoteGradient} alt="" fill className="object-cover" />
                    </figure>
                    <div className="relative z-10 space-y-4">
                      <div className="flex flex-col items-center justify-center gap-y-2">
                        <figure className="relative size-12 overflow-hidden rounded-full">
                          <Image
                            src={testimonial.avatar}
                            alt={testimonial.name}
                            fill
                            className="object-cover"
                          />
                        </figure>
                        <div className="text-center">
                          <p className="text-heading-6 font-normal text-white">
                            {testimonial.name}
                          </p>
                          <p className="text-tagline-3 font-normal text-white/60">
                            {testimonial.role}
                          </p>
                        </div>
                      </div>
                      <blockquote className="text-tagline-2 mx-auto max-w-2xl text-center font-normal text-white/90">
                        {testimonial.quote}
                      </blockquote>
                    </div>
                  </div>
                </div>
              </RevealAnimation>
            ) : null}

            {data.closingParagraph ? (
              <RevealAnimation delay={0.4} asChild={false}>
                <p className="text-tagline-2 text-secondary/60 font-normal">
                  {data.closingParagraph}
                </p>
              </RevealAnimation>
            ) : null}
          </div>

          {details ? (
            <RevealAnimation delay={0.2} direction="right">
              <aside className="w-full shrink-0 xl:w-[390px]">
                <div className="border-stroke-1 relative w-full space-y-6 overflow-hidden rounded-2xl border bg-surface p-8">
                  <figure className="absolute top-0 left-1/2 z-0 -translate-x-1/2" aria-hidden>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="380"
                      height="134"
                      viewBox="0 0 380 134"
                      fill="none"
                    >
                      <g
                        filter="url(#project-details-sidebar-glow)"
                        style={{ mixBlendMode: 'plus-lighter' }}
                      >
                        <ellipse cx="199" cy="-17.5" rx="115" ry="67.5" fill="#8D59FF" />
                      </g>
                      <defs>
                        <filter
                          id="project-details-sidebar-glow"
                          x="0"
                          y="-169"
                          width="398"
                          height="303"
                          filterUnits="userSpaceOnUse"
                          colorInterpolationFilters="sRGB"
                        >
                          <feFlood floodOpacity="0" result="BackgroundImageFix" />
                          <feBlend
                            mode="normal"
                            in="SourceGraphic"
                            in2="BackgroundImageFix"
                            result="shape"
                          />
                          <feGaussianBlur stdDeviation="42" result="effect1_foregroundBlur" />
                        </filter>
                      </defs>
                    </svg>
                  </figure>
                  <h3 className="text-heading-5 relative z-10 font-normal">Details</h3>
                  <div className="relative z-10">
                    {DETAIL_META.map(({ key, label, Icon }, index) => (
                      <div
                        key={key}
                        className={cn(
                          'grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 py-3',
                          index < DETAIL_META.length - 1 && 'border-stroke-1 border-b'
                        )}
                      >
                        <p className="text-tagline-2 text-secondary/60 flex items-center gap-x-1.5 font-normal">
                          <Icon className="size-4 shrink-0" />
                          <span>{label}</span>
                        </p>
                        <p className="text-tagline-3 text-secondary min-w-0 text-right font-normal">
                          {details[key]}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </aside>
            </RevealAnimation>
          ) : null}
        </div>
      </div>
    </section>
  );
};

export default ProjectDetailsContent;
