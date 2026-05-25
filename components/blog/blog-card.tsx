import Link from 'next/link';
import type { BlogPost } from '@/lib/blog/posts';
import { cn } from '@/lib/utils';

const categoryColors: Record<BlogPost['category'], string> = {
  Equipment: 'bg-zinc-800 text-zinc-200',
  Construction: 'bg-zinc-800 text-zinc-200',
  Podcasting: 'bg-zinc-800 text-zinc-200',
  'About MBG': 'bg-zinc-800 text-zinc-200',
  'Client Guides': 'bg-zinc-800 text-zinc-200',
};

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="flex flex-col rounded-lg border border-zinc-800 bg-zinc-900/40 p-5 transition-colors hover:border-zinc-600">
      <span
        className={cn(
          'mb-3 w-fit rounded-full px-2.5 py-0.5 text-xs font-medium',
          categoryColors[post.category]
        )}
      >
        {post.category}
      </span>
      <h2 className="text-lg font-semibold text-white">
        <Link href={`/blog/${post.slug}`} className="hover:underline">
          {post.title}
        </Link>
      </h2>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">
        {post.excerpt}
      </p>
      <time
        dateTime={post.publishedAt}
        className="mt-4 text-xs text-zinc-500"
      >
        {new Date(post.publishedAt).toLocaleDateString('en-ZA', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })}
      </time>
      <Link
        href={`/blog/${post.slug}`}
        className="mt-3 text-sm font-medium text-white hover:underline"
      >
        Read more
      </Link>
    </article>
  );
}
