import Badge from '@/components/shared/ui/badge/badge';
import ButtonPrimary from '@/components/shared/ui/button/button-primary';
import type { BlogPost } from '@/interface';
import Image from 'next/image';
import Link from 'next/link';

interface BlogCardProps {
  post: BlogPost;
}

const BlogCard = ({ post }: BlogCardProps) => {
  return (
    <article className="border-stroke-4 mx-auto max-w-[500px] overflow-hidden rounded-[20px] border bg-surface md:mx-0 md:max-w-full">
      <figure className="relative aspect-[1.6/1] w-full overflow-hidden">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="size-full object-cover"
        />
      </figure>
      <div className="space-y-6 p-6">
        <div className="flex items-center gap-3.5 xl:gap-6">
          <Badge text={post.tag} />
          <span className="flex items-center gap-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="21"
              height="20"
              viewBox="0 0 21 20"
              fill="none"
            >
              <path
                d="M10.5 17.5C14.6421 17.5 18 14.1421 18 10C18 5.85786 14.6421 2.5 10.5 2.5C6.35786 2.5 3 5.85786 3 10C3 14.1421 6.35786 17.5 10.5 17.5Z"
                className="stroke-secondary"
                strokeMiterlimit="10"
              />
              <path
                d="M10.5 5.625V10H14.875"
                className="stroke-secondary"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-tagline-3 text-secondary font-normal whitespace-nowrap">
              {post.readTime}
            </span>
          </span>
        </div>
        <div className="space-y-2">
          <p className="xl:text-heading-5 text-heading-6 text-secondary">
            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
          </p>
          <p className="line-clamp-2">{post.description}</p>
        </div>

        <Link href={`/blog/${post.slug}`}>
          <ButtonPrimary text="Read more" />
        </Link>
      </div>
    </article>
  );
};

export default BlogCard;
