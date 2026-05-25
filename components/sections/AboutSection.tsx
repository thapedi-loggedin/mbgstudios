import { AboutContent } from '@/components/sections/about-content';

/** Static About section after the intro scroll. */
export function AboutSection() {
  return (
    <div className="flex w-full items-center justify-center bg-black px-4 py-12 sm:px-8 md:py-20">
      <AboutContent />
    </div>
  );
}
