'use client';

import { cn } from '@/lib/utils';

type LiquidGlassProps = {
  className?: string;
  /** Blur strength (px) */
  blur?: number;
  /** Overlay tint — keep low on dark backgrounds */
  intensity?: 'subtle' | 'medium' | 'strong';
};

export function LiquidGlass({
  className,
  blur = 16,
  intensity = 'medium',
}: LiquidGlassProps) {
  const tint =
    intensity === 'subtle'
      ? 'from-white/[0.04] via-transparent to-black/10'
      : intensity === 'strong'
        ? 'from-white/[0.14] via-white/[0.04] to-black/20'
        : 'from-white/[0.08] via-white/[0.02] to-black/15';

  return (
    <div
      className={cn('liquid-glass pointer-events-none absolute inset-0', className)}
      aria-hidden
    >
      {/* Frosted refraction layer */}
      <div
        className="absolute inset-0"
        style={{
          backdropFilter: `blur(${blur}px) saturate(160%) contrast(1.08)`,
          WebkitBackdropFilter: `blur(${blur}px) saturate(160%) contrast(1.08)`,
        }}
      />
      {/* Liquid tint + edge highlights */}
      <div
        className={cn(
          'absolute inset-0 bg-gradient-to-br',
          tint
        )}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(255,255,255,0.12),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_80%_100%,rgba(255,255,255,0.06),transparent_50%)]" />
      {/* Specular rim */}
      <div className="absolute inset-0 rounded-[inherit] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.18),inset_0_-1px_0_0_rgba(255,255,255,0.04)]" />
      <div className="absolute inset-0 border border-white/[0.08]" />
      {/* Subtle liquid shimmer */}
      <div className="liquid-glass-shimmer absolute inset-0 opacity-40" />
    </div>
  );
}
