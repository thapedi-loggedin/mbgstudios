'use client';

import { motion, useTransform } from 'framer-motion';
import { Waves } from '@/components/ui/wave-background';
import { LiquidGlass } from '@/components/ui/liquid-glass';
import { useIntroScroll } from '@/components/intro-scroller';

export function Hero() {
  const { sceneFloat, prefersReducedMotion } = useIntroScroll();

  const opacity = useTransform(sceneFloat, (v) => {
    if (prefersReducedMotion) return v < 0.75 ? 1 : 0;
    if (v <= 0.25) return 1;
    return Math.max(0, 1 - (v - 0.25) / 0.45);
  });

  const y = useTransform(sceneFloat, (v) => {
    if (prefersReducedMotion) return 0;
    if (v <= 0.25) return 0;
    return -((v - 0.25) / 0.45) * 80;
  });

  const wavesOpacity = useTransform(sceneFloat, (v) => {
    if (prefersReducedMotion) return v < 0.75 ? 1 : 0;
    if (v <= 0.35) return 1;
    return Math.max(0, 1 - (v - 0.35) / 0.4);
  });

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-black">
      <motion.div className="absolute inset-0 isolate" style={{ opacity: wavesOpacity }}>
        <Waves
          className="h-full w-full"
          strokeColor="#ffffff"
          backgroundColor="#000000"
          showPointer={false}
        />
        <LiquidGlass blur={20} intensity="medium" />
      </motion.div>
      <motion.div
        className="relative z-10 flex flex-col items-center justify-center px-4 sm:px-6"
        style={{ opacity, y }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo.png"
          alt="MBG Studios"
          className="max-h-[35vh] w-auto max-w-[85vw] object-contain sm:max-h-[40vh]"
        />
        <p className="mt-6 text-xs tracking-[0.2em] text-white uppercase sm:text-sm sm:tracking-[0.35em]">
          Photography & Videography
        </p>
      </motion.div>
    </div>
  );
}
