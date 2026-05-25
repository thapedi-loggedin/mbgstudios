'use client';

import { motion } from 'framer-motion';

const testimonials = [
  {
    quote: 'Professional, on time, and the deliverables exceeded our expectations. MBG Studios understood exactly what we needed.',
    author: 'Project lead, commercial development',
  },
  {
    quote: 'The construction progress documentation was clear and consistent. It made stakeholder updates straightforward.',
    author: 'Construction manager',
  },
  {
    quote: 'From our product shots to our event film, the quality and attention to detail were outstanding.',
    author: 'Brand director',
  },
];

export function Testimonials() {
  return (
    <div className="flex min-h-full w-full flex-col items-center justify-center bg-black px-4 py-12 md:px-8 md:py-20">
      <h2 className="text-sm font-medium tracking-[0.3em] text-white uppercase">
        Testimonials
      </h2>
      <div className="mx-auto mt-12 flex max-w-2xl flex-col gap-12">
        {testimonials.map((t, i) => (
          <motion.blockquote
            key={i}
            className="text-center"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <p className="text-lg italic leading-relaxed text-white md:text-xl">
              &ldquo;{t.quote}&rdquo;
            </p>
            <footer className="mt-4 text-sm text-white">— {t.author}</footer>
          </motion.blockquote>
        ))}
      </div>
    </div>
  );
}
