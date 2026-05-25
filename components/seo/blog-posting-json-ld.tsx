import type { BlogPost } from '@/lib/blog/posts';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://mbgstudios.com';

export function BlogPostingJsonLd({ post }: { post: BlogPost }) {
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    author: {
      '@type': 'Organization',
      name: 'MBG Studios',
    },
    publisher: {
      '@type': 'Organization',
      name: 'MBG Studios',
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/logo.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/blog/${post.slug}`,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
    />
  );
}
