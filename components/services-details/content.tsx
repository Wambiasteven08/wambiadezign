'use client';

import RevealAnimation from '@/components/animation/reveal-animation';
import ClientStory from '@/components/services-details/client-story';
import ServiceToc from '@/components/services-details/service-toc';
import type { ServiceDetail } from '@/interface';
import { slugify } from '@/utils/slugify';
import { type ReactNode, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import rehypeSlug from 'rehype-slug';

interface ContentProps {
  data: Partial<ServiceDetail>;
  content: string;
}

const headingId = (children: ReactNode): string => {
  if (typeof children === 'string') return slugify(children);
  if (Array.isArray(children)) {
    return slugify(children.map((child) => (typeof child === 'string' ? child : '')).join(''));
  }
  return '';
};

const Content = ({ data, content }: ContentProps) => {
  const headingRefs = useRef<Record<string, HTMLElement | null>>({});

  return (
    <section className="pt-32 pb-24 sm:pt-36 md:pt-42 md:pb-36 lg:pb-44 xl:pt-[180px] xl:pb-[200px]">
      <div className="main-container">
        <div className="flex items-start lg:gap-[72px]">
          <div className="w-full max-w-full lg:max-w-[767px]">
            <RevealAnimation delay={0.2}>
              <div className="service-details-markdown mb-[72px]">
                <ReactMarkdown
                  rehypePlugins={[rehypeSlug]}
                  components={{
                    h2: ({ children }) => {
                      const id = headingId(children);
                      return (
                        <h2
                          id={id}
                          ref={(el) => {
                            headingRefs.current[id] = el;
                          }}
                        >
                          {children}
                        </h2>
                      );
                    },
                    h3: ({ children }) => {
                      const id = headingId(children);
                      return (
                        <h3
                          id={id}
                          ref={(el) => {
                            headingRefs.current[id] = el;
                          }}
                        >
                          {children}
                        </h3>
                      );
                    },
                  }}
                >
                  {content}
                </ReactMarkdown>
              </div>
            </RevealAnimation>

            <ClientStory
              ref={(el) => {
                headingRefs.current['client-stories'] = el;
              }}
              quote={data.clientQuote}
              name={data.clientName}
              role={data.clientRole}
              avatar={data.clientAvatar}
            />
          </div>

          <ServiceToc categories={data.categories ?? []} headingRefs={headingRefs} />
        </div>
      </div>
    </section>
  );
};

export default Content;
