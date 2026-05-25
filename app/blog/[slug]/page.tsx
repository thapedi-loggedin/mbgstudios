import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BlogPostBody } from '@/components/blog/blog-post-body';
import { BlogPostingJsonLd } from '@/components/seo/blog-posting-json-ld';
import { blogPosts } from '@/lib/blog/posts';
import { getPostBySlug } from '@/lib/blog/queries';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: 'Post not found' };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.publishedAt,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 md:py-16">
      <BlogPostingJsonLd post={post} />
      <Link
        href="/blog"
        className="text-sm text-zinc-400 hover:text-white"
      >
        &larr; Back to blog
      </Link>
      <p className="mt-6 text-xs font-medium tracking-wide text-zinc-500 uppercase">
        {post.category}
      </p>
      <h1 className="mt-2 text-2xl font-semibold text-white md:text-4xl">
        {post.title}
      </h1>
      <time
        dateTime={post.publishedAt}
        className="mt-4 block text-sm text-zinc-500"
      >
        {new Date(post.publishedAt).toLocaleDateString('en-ZA', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })}
      </time>
      <div className="mt-10 border-t border-zinc-800 pt-10">
        <BlogPostBody body={post.body} />
      </div>
      <p className="mt-12 border-t border-zinc-800 pt-8 text-center text-sm text-zinc-400">
        Ready to work together?{' '}
        <Link href="/#contact" className="text-white underline">
          Get in touch
        </Link>
      </p>
    </main>
  );
}
