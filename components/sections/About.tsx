'use client';

import { motion, useTransform } from 'framer-motion';
import { useIntroScroll } from '@/components/intro-scroller';
import { AboutContent } from '@/components/sections/about-content';

/** About layer inside the Hero → About intro scroll (opacity handled by IntroSceneLayer). */
export function About() {
  const { sceneFloat, prefersReducedMotion } = useIntroScroll();

  const y = useTransform(sceneFloat, (v) => {
    if (prefersReducedMotion) return 0;
    if (v <= 0.25) return 32;
    return 32 - ((v - 0.25) / 0.45) * 32;
  });

  return (
    <div className="flex h-full w-full items-center justify-center bg-black px-4 py-12 sm:px-8 md:py-20">
      <motion.div style={{ y }}>
        <AboutContent showHeading={false} />
      </motion.div>
    </div>
  );
}
