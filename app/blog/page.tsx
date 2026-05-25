import type { Metadata } from 'next';
import { BlogCard } from '@/components/blog/blog-card';
import { blogPosts } from '@/lib/blog/posts';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Insights on photography, videography, construction progress, podcasting in South Africa, and working with MBG Studios.',
};

export default function BlogIndexPage() {
  const sorted = [...blogPosts].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 md:py-16">
      <h1 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
        Blog
      </h1>
      <p className="mt-3 max-w-2xl text-zinc-400">
        Equipment notes, construction documentation tips, podcasting in South
        Africa, and guides for clients working with MBG Studios.
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {sorted.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </main>
  );
}
