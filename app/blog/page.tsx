import FeaturedBlog from '@/components/blog/featured-blog';
import LearnBlog from '@/components/blog/learn-blog';
import Cta from '@/components/shared/cta';
import type { BlogPost } from '@/interface';
import { generateMetadata } from '@/utils/generateMetaData';
import getMarkDownData from '@/utils/getMarkDownData';
import type { Metadata } from 'next';

export const metadata: Metadata = generateMetadata(
  'Blog || Wambia Dezign',
  'Insights from the Wambia Dezign studio on design, development, brand, and marketing—practical guides to help you build and grow.'
);

const BlogPage = () => {
  const posts = getMarkDownData<BlogPost>('data/blog', false, 'order');
  const featuredPosts = posts.slice(0, 3);

  return (
    <div className="bg-background-13">
      <FeaturedBlog posts={featuredPosts} />
      <LearnBlog posts={posts} />
      <Cta />
    </div>
  );
};

export default BlogPage;
