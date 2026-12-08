import DetailsBody from '@/components/blog-details/details-body';
import RelatedBlog from '@/components/blog-details/related-blog';
import Cta from '@/components/shared/cta';
import type { BlogPost } from '@/interface';
import { generateMetadata as buildMeta } from '@/utils/generateMetaData';
import getMarkDownContent from '@/utils/getMarkDownContent';
import getMarkDownData from '@/utils/getMarkDownData';
import type { Metadata } from 'next';

export async function generateStaticParams() {
  const posts = getMarkDownData<BlogPost>('data/blog', false, 'order');
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const slug = (await params).slug;
  const doc = getMarkDownContent('data/blog/', slug);
  const data = doc.data as Partial<BlogPost>;
  const title = data.title ? `${data.title} - Blog || Wambia Dezign` : 'Blog Details || Wambia Dezign';

  return buildMeta(title, data.description);
}

const BlogDetailsPage = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const slug = (await params).slug;
  const doc = getMarkDownContent('data/blog/', slug);
  const data = doc.data as Partial<BlogPost>;

  return (
    <div className="bg-background-13">
      <DetailsBody data={data} content={doc.content} />
      <RelatedBlog currentSlug={slug} />
      <Cta />
    </div>
  );
};

export default BlogDetailsPage;
