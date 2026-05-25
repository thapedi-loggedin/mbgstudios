import { SiteNav, NAV_HEIGHT_PX } from '@/components/site-nav';
import { SiteFooter } from '@/components/site-footer';

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteNav visible />
      <div
        className="min-h-screen bg-black text-white"
        style={{ paddingTop: NAV_HEIGHT_PX }}
      >
        {children}
      </div>
      <SiteFooter variant="blog" />
    </>
  );
}
