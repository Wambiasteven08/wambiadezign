'use client';

import RevealAnimation from '@/components/animation/reveal-animation';
import Badge from '@/components/shared/ui/badge/badge';
import ButtonPrimary from '@/components/shared/ui/button/button-primary';
import type { BlogPost } from '@/interface';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Autoplay, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

interface FeaturedBlogProps {
  posts: BlogPost[];
}

const FeaturedBlog = ({ posts }: FeaturedBlogProps) => {
  const [paginationEl, setPaginationEl] = useState<HTMLDivElement | null>(null);

  return (
    <section className="pt-32 pb-14 sm:pt-36 md:pt-42 md:pb-16 lg:pb-[88px] xl:pt-[180px] xl:pb-[100px]">
      <div className="main-container">
        <div className="space-y-10 md:space-y-[70px]">
          <RevealAnimation delay={0.2}>
            <h2 className="mx-auto max-w-[700px] text-center">Insights from the Wambia Dezign studio</h2>
          </RevealAnimation>
          <RevealAnimation delay={0.3}>
            <div className="relative">
              <Swiper
                key={paginationEl ? 'paginated' : 'pending'}
                modules={[Pagination, Autoplay]}
                slidesPerView={1}
                spaceBetween={40}
                loop
                speed={1000}
                observer
                observeParents
                autoplay={{ delay: 4000, disableOnInteraction: false }}
                pagination={
                  paginationEl ? { clickable: true, el: paginationEl, type: 'bullets' } : false
                }
                className="blog-article-swiper"
              >
                {posts.map((post) => (
                  <SwiperSlide key={post.slug}>
                    <article>
                      <figure className="max-h-[550px] w-full overflow-hidden rounded-t-[20px]">
                        <Image
                          src={post.coverImage}
                          alt={post.title}
                          width={1290}
                          height={550}
                          className="h-full w-full object-cover"
                        />
                      </figure>
                      <div className="bg-background-1 space-y-6 rounded-b-[20px] px-4 py-8 md:p-8">
                        <div className="flex items-center gap-2">
                          <Badge text={post.tag} />
                          <span className="text-tagline-3 text-secondary/60 font-normal">
                            {post.author}
                          </span>
                          <span className="h-[6px] w-[5px] rounded-full bg-surface" />
                          <time
                            dateTime={post.dateTime}
                            className="text-tagline-3 text-secondary/60 font-normal"
                          >
                            {post.date}
                          </time>
                        </div>
                        <div>
                          <h3 className="sm:text-heading-5 text-tagline-1 mb-2 font-normal">
                            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                          </h3>
                          <p className="sm:text-tagline-1 text-tagline-2 text-secondary/60 font-normal">
                            {post.description}
                          </p>
                        </div>
                        <Link href={`/blog/${post.slug}`}>
                          <ButtonPrimary text="Read more" />
                        </Link>
                      </div>
                    </article>
                  </SwiperSlide>
                ))}
              </Swiper>
              <div ref={setPaginationEl} className="pagination-bullets mt-5 md:mt-14" />
            </div>
          </RevealAnimation>
        </div>
      </div>
    </section>
  );
};

export default FeaturedBlog;
