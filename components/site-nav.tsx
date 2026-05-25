'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LiquidGlass } from '@/components/ui/liquid-glass';
import { cn } from '@/lib/utils';

export const NAV_HEIGHT_PX = 56;

const HOME_SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'services', label: 'Services' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'contact', label: 'Contact' },
] as const;

export function SiteNav({
  visible = true,
  activeSection,
  onSectionChange,
}: {
  visible?: boolean;
  activeSection?: string;
  onSectionChange?: (id: string) => void;
}) {
  const pathname = usePathname();
  const isHome = pathname === '/';

  const scrollToSection = useCallback((id: string) => {
    if (!isHome) {
      window.location.href = `/#${id}`;
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    const top =
      el.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT_PX - 8;
    window.scrollTo({ top, behavior: 'smooth' });
    onSectionChange?.(id);
  }, [isHome, onSectionChange]);

  const tabActive = isHome
    ? 'bg-white/12 text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)]'
    : 'bg-zinc-800 text-white';
  const tabIdle = isHome
    ? 'text-zinc-300 hover:bg-white/8 hover:text-white'
    : 'text-zinc-400 hover:text-white';

  return (
    <header
      className={cn(
        'fixed top-0 right-0 left-0 z-50 transition-opacity duration-300',
        'pt-[env(safe-area-inset-top)]',
        isHome
          ? 'isolate border-b border-white/[0.08] bg-transparent'
          : 'border-b border-zinc-800/80 bg-black/90 backdrop-blur-md',
        visible ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      )}
      style={{ minHeight: NAV_HEIGHT_PX }}
      role="banner"
    >
      {isHome && <LiquidGlass blur={20} intensity="medium" />}
      <div
        className={cn(
          'relative z-10 h-full min-h-[inherit] items-center px-3 sm:px-4',
          isHome
            ? 'grid w-full grid-cols-[1fr_auto_1fr]'
            : 'flex gap-3'
        )}
      >
        <Link
          href="/"
          className={cn(
            'flex shrink-0 items-center gap-2',
            isHome ? 'justify-self-start' : undefined
          )}
          aria-label="MBG Studios home"
        >
          <Image
            src="/logo.png"
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 object-contain sm:h-9 sm:w-9"
          />
        </Link>

        <nav
          className={cn(
            'flex items-center gap-1 scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
            isHome
              ? 'max-w-[calc(100vw-5rem)] justify-center justify-self-center overflow-x-auto'
              : 'min-w-0 flex-1 overflow-x-auto'
          )}
          aria-label="Primary"
        >
          {isHome &&
            HOME_SECTIONS.map((section) => (
              <button
                key={section.id}
                type="button"
                onClick={() => scrollToSection(section.id)}
                className={cn(
                  'min-h-11 shrink-0 rounded-md px-3 text-xs whitespace-nowrap transition-colors sm:text-sm',
                  activeSection === section.id ? tabActive : tabIdle
                )}
              >
                {section.label}
              </button>
            ))}
          {!isHome && (
            <Link
              href="/"
              className={cn(
                'min-h-11 flex shrink-0 items-center rounded-md px-3 text-xs whitespace-nowrap sm:text-sm',
                tabIdle
              )}
            >
              Home
            </Link>
          )}
        </nav>

        {isHome && (
          <span
            className="h-8 w-8 justify-self-end sm:h-9 sm:w-9"
            aria-hidden
          />
        )}
      </div>
    </header>
  );
}

export function useHomeSectionObserver(enabled: boolean) {
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    if (!enabled) return;

    const ids = HOME_SECTIONS.map((s) => s.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: `-${NAV_HEIGHT_PX + 16}px 0px -55% 0px`,
        threshold: [0, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [enabled]);

  return activeSection;
}
