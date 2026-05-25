'use client';

import { motion } from 'framer-motion';
import { Camera, Video, Calendar, HardHat } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const services = [
  {
    icon: Camera,
    title: 'Studio Photography',
    description: 'Clean, controlled environments for product, portrait, and brand imagery that speaks for itself.',
  },
  {
    icon: Video,
    title: 'Videography',
    description: 'From concept to cut: commercials, events, and narrative pieces with a cinematic finish.',
  },
  {
    icon: Calendar,
    title: 'Event Coverage',
    description: 'Weddings, corporate events, and live moments captured with discretion and style.',
  },
  {
    icon: HardHat,
    title: 'Construction Progress',
    description: 'Documentation built on over 15 years in the industry. Clear, consistent progress reports for stakeholders.',
  },
];

export function Services() {
  return (
    <div className="flex min-h-full w-full flex-col items-center justify-center bg-black px-4 py-12 sm:px-6 md:py-20">
      <h2 className="text-sm font-medium tracking-[0.3em] text-white uppercase">
        Services
      </h2>
      <div className="mx-auto mt-12 grid w-full max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2">
        {services.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <Card className="border-zinc-800 bg-zinc-900/50 shadow-none">
              <CardContent className="flex flex-col gap-3 p-6">
                <item.icon className="h-6 w-6 text-white" aria-hidden />
                <h3 className="font-semibold tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-white">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
