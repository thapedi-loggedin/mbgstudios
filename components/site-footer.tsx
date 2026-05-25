import Link from 'next/link';

const INSTAGRAM_URL = 'https://instagram.com/mbgstudios';

export function SiteFooter({ variant = 'home' }: { variant?: 'home' | 'blog' }) {
  return (
    <footer className="border-t border-zinc-800 bg-black px-4 py-8 text-sm text-zinc-400 sm:px-6">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="font-medium tracking-wide text-white">MBG Studios</p>
          <p className="mt-1">Photography &amp; Videography</p>
          <p className="mt-2 text-xs text-zinc-500">
            &copy; {new Date().getFullYear()} MBG Studios. All rights reserved.
          </p>
        </div>
        <div className="flex flex-col items-center gap-2 sm:items-end">
          <p>
            Site built by <span className="text-white">MBG Digital</span>
          </p>
          <nav className="flex flex-wrap justify-center gap-4 text-xs" aria-label="Footer">
            {variant === 'blog' ? (
              <>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
                <Link href="/#contact" className="hover:text-white">
                  Contact
                </Link>
              </>
            ) : (
              <>
                <Link href="#portfolio" className="hover:text-white">
                  Portfolio
                </Link>
                <Link href="#contact" className="hover:text-white">
                  Contact
                </Link>
              </>
            )}
            <Link href="/blog" className="hover:text-white">
              Blog
            </Link>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Instagram
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
