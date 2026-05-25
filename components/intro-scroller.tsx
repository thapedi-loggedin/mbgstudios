'use client';

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  type MotionValue,
} from 'framer-motion';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';

/** Extra scroll beyond one viewport to drive Hero → About (keep total track short). */
const INTRO_SCROLL_VH = 50;

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

type IntroScrollContextValue = {
  sceneFloat: MotionValue<number>;
  prefersReducedMotion: boolean;
};

const IntroScrollContext = createContext<IntroScrollContextValue | null>(null);

export function useIntroScroll() {
  const ctx = useContext(IntroScrollContext);
  if (!ctx) {
    throw new Error('useIntroScroll must be used within IntroScroller');
  }
  return ctx;
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    (onStoreChange) => {
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      mq.addEventListener('change', onStoreChange);
      return () => mq.removeEventListener('change', onStoreChange);
    },
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    () => false
  );
}

export function IntroScroller({
  onIntroDone,
  onPastIntro,
}: {
  onIntroDone?: (done: boolean) => void;
  onPastIntro?: (past: boolean) => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  // Compress scroll: short hero hold, quick crossfade, then hold on About
  const sceneFloat = useTransform(scrollYProgress, (p) => {
    if (p <= 0.1) return 0;
    if (p >= 0.52) return 1;
    return (p - 0.1) / 0.42;
  });

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    onIntroDone?.(p >= 0.92);
  });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const past = !entry.isIntersecting;
        onPastIntro?.(past);
      },
      { threshold: 0 }
    );

    observer.observe(track);
    return () => observer.disconnect();
  }, [onPastIntro]);

  return (
    <IntroScrollContext.Provider value={{ sceneFloat, prefersReducedMotion }}>
      <div
        ref={trackRef}
        className="relative w-full"
        style={{ height: `calc(100dvh + ${INTRO_SCROLL_VH}vh)` }}
      >
        <div className="sticky top-0 min-h-[100dvh] h-[100dvh] w-full overflow-hidden">
          <div className="relative h-full w-full">
            <IntroSceneLayer sceneIndex={0} sceneFloat={sceneFloat}>
              <Hero />
            </IntroSceneLayer>
            <IntroSceneLayer sceneIndex={1} sceneFloat={sceneFloat}>
              <About />
            </IntroSceneLayer>
          </div>
        </div>
      </div>
    </IntroScrollContext.Provider>
  );
}

function IntroSceneLayer({
  children,
  sceneIndex,
  sceneFloat,
}: {
  children: ReactNode;
  sceneIndex: number;
  sceneFloat: MotionValue<number>;
}) {
  const { prefersReducedMotion } = useIntroScroll();

  const opacity = useTransform(sceneFloat, (v) => {
    const d = v - sceneIndex;
    return clamp(1 - Math.abs(d), 0, 1);
  });

  const y = useTransform(sceneFloat, (v) => {
    if (prefersReducedMotion) return 0;
    const d = v - sceneIndex;
    return d * 24;
  });

  const pointerEvents = useTransform(sceneFloat, (v): 'auto' | 'none' => {
    const d = Math.abs(v - sceneIndex);
    return d < 0.5 ? 'auto' : 'none';
  });

  return (
    <motion.section
      className="absolute inset-0 will-change-[opacity,transform]"
      style={{
        opacity,
        y,
        pointerEvents: pointerEvents as unknown as 'auto' | 'none',
      }}
    >
      {children}
    </motion.section>
  );
}
