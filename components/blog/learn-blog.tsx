'use client';

import RevealAnimation from '@/components/animation/reveal-animation';
import BlogCard from '@/components/blog/blog-card';
import ButtonPrimary from '@/components/shared/ui/button/button-primary';
import { useTabIndicator } from '@/hooks/useTabIndicator';
import type { BlogPost } from '@/interface';
import { cn } from '@/utils/cn';
import Link from 'next/link';
import { useRef, useState } from 'react';

const categories = ['All', 'Design', 'Marketing', 'Development', 'Brand'] as const;

interface LearnBlogProps {
  posts: BlogPost[];
}

const LearnBlog = ({ posts }: LearnBlogProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabListRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const barStyle = useTabIndicator(activeIndex, tabRefs, tabListRef);

  const activeCategory = categories[activeIndex];
  const filteredPosts =
    activeIndex === 0
      ? posts
      : posts.filter((post) => post.tag.toLowerCase() === activeCategory.toLowerCase());

  return (
    <section className="bg-background-2 py-14 md:py-[100px]">
      <div className="main-container">
        {/* desktop tabs */}
        <div
          role="tablist"
          className="border-stroke-2 relative hidden items-center justify-center border-b lg:flex"
          ref={tabListRef}
        >
          <div
            className="bg-primary-500 absolute bottom-[-0.8px] z-[1] h-[2px] transition-all duration-500 ease-in-out"
            style={{ left: barStyle.left, width: barStyle.width }}
          />
          {categories.map((category, index) => (
            <button
              key={category}
              type="button"
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              data-state={activeIndex === index ? 'selected' : undefined}
              onClick={() => setActiveIndex(index)}
              className="data-[state=selected]:text-secondary text-secondary/60 -mb-px cursor-pointer px-10 py-3 focus-visible:outline-0"
            >
              <span className="md:text-tagline-2 lg:text-tagline-1 font-medium">{category}</span>
            </button>
          ))}
        </div>

        {/* mobile tabs */}
        <div className="grid grid-cols-12 items-center justify-center gap-4 lg:hidden">
          {categories.map((category, index) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveIndex(index)}
              data-mobile-active={activeIndex === index}
              className={cn(
                'text-tagline-2 text-secondary/60 border-stroke-2 col-span-4 cursor-pointer rounded-md border bg-surface px-3.5 py-2 font-medium transition-all md:col-span-2',
                'data-[mobile-active=true]:bg-primary-500 data-[mobile-active=true]:border-primary-600 data-[mobile-active=true]:scale-105 data-[mobile-active=true]:text-white'
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-12 gap-y-6 sm:gap-5 md:gap-8">
          {filteredPosts.map((post, index) => (
            <RevealAnimation
              key={post.slug}
              delay={0.1 * ((index % 3) + 1)}
              className="col-span-12 sm:col-span-6 lg:col-span-4"
            >
              <div>
                <BlogCard post={post} />
              </div>
            </RevealAnimation>
          ))}
        </div>

        <RevealAnimation delay={0.2}>
          <div className="mx-auto mt-14 flex w-[80%] items-center justify-center sm:w-auto">
            <Link href="/blog">
              <ButtonPrimary text="Explore more blog" />
            </Link>
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
};

export default LearnBlog;
