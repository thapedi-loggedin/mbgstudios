'use client';

import { useState } from 'react';
import { IntroScroller } from '@/components/intro-scroller';
import { SiteNav, useHomeSectionObserver } from '@/components/site-nav';
import { SiteFooter } from '@/components/site-footer';
import { AboutSection } from '@/components/sections/AboutSection';
import { Portfolio } from '@/components/sections/Portfolio';
import { Services } from '@/components/sections/Services';
import { Testimonials } from '@/components/sections/Testimonials';
import { Contact } from '@/components/sections/Contact';
import { cn } from '@/lib/utils';

export function SiteLayout() {
  const [introDone, setIntroDone] = useState(false);
  const [pastIntro, setPastIntro] = useState(false);
  const activeSection = useHomeSectionObserver(introDone);

  return (
    <>
      <SiteNav visible={introDone} activeSection={activeSection} />
      <main className="bg-black text-white">
        <div id="top" className="scroll-mt-20" />
        <h1 className="sr-only">MBG Studios — Photography &amp; Videography</h1>
        <IntroScroller
          onIntroDone={setIntroDone}
          onPastIntro={setPastIntro}
        />
        <section
          id="about"
          className={cn(
            'scroll-mt-20 border-t border-zinc-900',
            pastIntro
              ? 'visible'
              : 'pointer-events-none invisible h-0 overflow-hidden border-0'
          )}
          aria-hidden={!pastIntro}
        >
          <AboutSection />
        </section>
        <section
          id="portfolio"
          className="min-h-screen scroll-mt-20 border-t border-zinc-900"
        >
          <Portfolio />
        </section>
        <section
          id="services"
          className="min-h-screen scroll-mt-20 border-t border-zinc-900"
        >
          <Services />
        </section>
        <section
          id="testimonials"
          className="min-h-screen scroll-mt-20 border-t border-zinc-900"
        >
          <Testimonials />
        </section>
        <section
          id="contact"
          className="min-h-screen scroll-mt-20 border-t border-zinc-900"
        >
          <Contact />
        </section>
      </main>
      <SiteFooter variant="home" />
    </>
  );
}
