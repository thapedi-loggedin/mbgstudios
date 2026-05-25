'use client';

import React, { createContext, useCallback, useContext, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const TOTAL_SECTIONS = 7;

const ScrollContainerContext = createContext<React.RefObject<HTMLDivElement | null> | null>(null);

function sectionProgress(v: number, index: number) {
  const start = index / TOTAL_SECTIONS;
  const end = (index + 1) / TOTAL_SECTIONS;
  if (v <= start) return 0;
  if (v >= end) return 1;
  return (v - start) / (end - start);
}

export function useSectionMotion(index: number) {
  const containerRef = useContext(ScrollContainerContext);
  const { scrollYProgress } = useScroll({
    container: containerRef ?? undefined,
    offset: ['start start', 'end end'],
  });

  const opacity = useTransform(scrollYProgress, (v) => {
    const p = sectionProgress(v, index);
    if (p <= 0) return 0;
    if (p >= 1) return 0;
    return Math.sin(p * Math.PI);
  });

  const y = useTransform(scrollYProgress, (v) => {
    const p = sectionProgress(v, index);
    if (p <= 0) return 24;
    if (p <= 0.5) return 24 - 48 * p;
    if (p <= 1) return -24 * (p - 0.5) * 2;
    return -24;
  });

  const scale = useTransform(scrollYProgress, (v) => {
    const p = sectionProgress(v, index);
    if (p <= 0) return 0.98;
    if (p >= 1) return 0.98;
    if (p <= 0.5) return 0.98 + 0.02 * (p * 2);
    return 1 - 0.02 * ((p - 0.5) * 2);
  });

  return { opacity, y, scale };
}

export function useHeroContentMotion() {
  const containerRef = useContext(ScrollContainerContext);
  const { scrollYProgress } = useScroll({
    container: containerRef ?? undefined,
    offset: ['start start', 'end end'],
  });

  // Hero content moves up and fades out as we scroll from section 0 to 1
  const heroProgress = useTransform(scrollYProgress, (v) => {
    const p = sectionProgress(v, 0);
    return Math.min(1, Math.max(0, p));
  });

  const opacity = useTransform(heroProgress, (v) => {
    if (v <= 0.5) return 1;
    return Math.max(0, 1 - (v - 0.5) * 2);
  });

  const y = useTransform(heroProgress, (v) => {
    if (v <= 0.5) return 0;
    return -(v - 0.5) * 200;
  });

  return { opacity, y };
}

export function useAboutMotion() {
  const containerRef = useContext(ScrollContainerContext);
  const { scrollYProgress } = useScroll({
    container: containerRef ?? undefined,
    offset: ['start start', 'end end'],
  });

  // About section comes up from bottom as we scroll from section 0 to 1
  const aboutProgress = useTransform(scrollYProgress, (v) => {
    const p = sectionProgress(v, 1);
    return Math.min(1, Math.max(0, p));
  });

  const opacity = useTransform(aboutProgress, (v) => {
    if (v <= 0.5) return 0;
    return Math.min(1, (v - 0.5) * 2);
  });

  const y = useTransform(aboutProgress, (v) => {
    if (v <= 0.5) return 100;
    return 100 - (v - 0.5) * 200;
  });

  return { opacity, y };
}

export function ScrollSection({
  index,
  children,
}: {
  index: number;
  children: React.ReactNode;
}) {
  const { opacity, y, scale } = useSectionMotion(index);

  // Hero section (index 0) doesn't get transformed - only its content does
  if (index === 0) {
    return (
      <section
        className="h-screen w-full shrink-0 snap-start"
        style={{ scrollSnapStop: 'always' }}
      >
        {children}
      </section>
    );
  }

  return (
    <motion.section
      className="h-screen w-full shrink-0 snap-start"
      style={{ opacity, y, scale, scrollSnapStop: 'always' }}
    >
      {children}
    </motion.section>
  );
}

export function ScrollContainer({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [, setMounted] = useState(false);
  const setRef = useCallback((el: HTMLDivElement | null) => {
    (containerRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
    setMounted((m) => !m);
  }, []);

  return (
    <ScrollContainerContext.Provider value={containerRef}>
      <div
        ref={setRef}
        className="h-screen w-full overflow-y-auto snap-y scroll-smooth"
        style={{ scrollSnapType: 'y mandatory' }}
      >
        {children}
      </div>
    </ScrollContainerContext.Provider>
  );
}
