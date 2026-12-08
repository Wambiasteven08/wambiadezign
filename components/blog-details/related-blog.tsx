import RevealAnimation from '@/components/animation/reveal-animation';
import TextReveal from '@/components/animation/text-reveal';
import BlogCard from '@/components/blog/blog-card';
import type { BlogPost } from '@/interface';
import getMarkDownData from '@/utils/getMarkDownData';

interface RelatedBlogProps {
  currentSlug: string;
}

const RelatedBlog = ({ currentSlug }: RelatedBlogProps) => {
  const posts = getMarkDownData<BlogPost>('data/blog', false, 'order')
    .filter((post) => post.slug !== currentSlug)
    .slice(0, 3);

  if (posts.length === 0) {
    return null;
  }

  return (
    <section className="pb-14 md:pb-16 lg:pb-[88px] xl:pb-[100px]">
      <div className="main-container space-y-10 md:space-y-14">
        <TextReveal delay={0.1}>
          <h2 className="mx-auto max-w-[700px] text-center">Related articles</h2>
        </TextReveal>

        <div className="grid grid-cols-12 gap-y-6 sm:gap-5 md:gap-8">
          {posts.map((post, index) => (
            <RevealAnimation
              key={post.slug}
              delay={0.1 * (index + 1)}
              className="col-span-12 sm:col-span-6 lg:col-span-4"
            >
              <div>
                <BlogCard post={post} />
              </div>
            </RevealAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RelatedBlog;
