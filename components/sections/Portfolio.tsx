'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Fullscreen from 'yet-another-react-lightbox/plugins/fullscreen';

const Lightbox = dynamic(
  () => import('yet-another-react-lightbox').then((mod) => mod.default),
  { ssr: false }
);

type GalleryImage = { src: string; width: number; height: number };

const STUDIO_IMAGES: GalleryImage[] = [
  { src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80', width: 800, height: 600 },
  { src: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80', width: 800, height: 600 },
  { src: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80', width: 800, height: 600 },
  { src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80', width: 800, height: 600 },
  { src: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&q=80', width: 800, height: 600 },
  { src: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80', width: 800, height: 600 },
];

const EVENTS_IMAGES: GalleryImage[] = [
  { src: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&q=80', width: 800, height: 600 },
  { src: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80', width: 800, height: 600 },
  { src: 'https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=800&q=80', width: 800, height: 600 },
  { src: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&q=80', width: 800, height: 600 },
  { src: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80', width: 800, height: 600 },
  { src: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80', width: 800, height: 600 },
];

const portfolioTabClass =
  'h-full w-full flex-none rounded-md border-0 px-2 py-0 text-sm shadow-none ring-0 after:hidden relative inset-0 top-0 left-0 translate-x-0 translate-y-0 data-[state=active]:bg-zinc-700 data-[state=active]:text-white data-[state=active]:shadow-none dark:data-[state=active]:border-0 dark:data-[state=active]:bg-zinc-700 data-[state=inactive]:text-zinc-400';

const CONSTRUCTION_IMAGES: GalleryImage[] = [
  { src: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80', width: 800, height: 600 },
  { src: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80', width: 800, height: 600 },
  { src: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80', width: 800, height: 600 },
  { src: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80', width: 800, height: 600 },
  { src: 'https://images.unsplash.com/photo-1523240795612-2a85a2799636?w=800&q=80', width: 800, height: 600 },
  { src: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=800&q=80', width: 800, height: 600 },
];

function GalleryGrid({
  images,
  onOpen,
  altPrefix,
}: {
  images: GalleryImage[];
  onOpen: (index: number) => void;
  altPrefix: string;
}) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
      {images.map((img, i) => (
        <button
          key={`${img.src}-${i}`}
          type="button"
          className="aspect-[4/3] overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-600"
          onClick={() => onOpen(i)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={img.src}
            alt={`${altPrefix} sample ${i + 1}`}
            className="h-full w-full object-cover transition-transform hover:scale-105"
          />
        </button>
      ))}
    </div>
  );
}

export function Portfolio() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [currentSlides, setCurrentSlides] = useState<GalleryImage[]>(STUDIO_IMAGES);

  const openLightbox = (index: number, slides: GalleryImage[]) => {
    setCurrentSlides(slides);
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="flex min-h-full w-full flex-col bg-black px-4 py-10 sm:px-6 md:px-12 md:py-16">
      <div className="mx-auto w-full max-w-5xl">
        <h2 className="text-center text-sm font-medium tracking-[0.3em] text-white uppercase">
          Portfolio
        </h2>
        <Tabs defaultValue="studio" className="mt-8 flex flex-1 flex-col">
          <TabsList className="mx-auto mb-8 grid h-11 w-full max-w-lg grid-cols-3 gap-1 rounded-lg border border-white/[0.08] bg-zinc-900/80 p-1 sm:max-w-2xl">
            <TabsTrigger value="studio" className={portfolioTabClass}>
              Studio
            </TabsTrigger>
            <TabsTrigger value="events" className={portfolioTabClass}>
              Events
            </TabsTrigger>
            <TabsTrigger value="construction" className={portfolioTabClass}>
              <span className="sm:hidden">Construction</span>
              <span className="hidden sm:inline">Construction Progress</span>
            </TabsTrigger>
          </TabsList>
          <TabsContent value="studio" className="mt-0 min-h-0 flex-1 overflow-auto">
            <GalleryGrid
              images={STUDIO_IMAGES}
              altPrefix="Studio photography"
              onOpen={(i) => openLightbox(i, STUDIO_IMAGES)}
            />
          </TabsContent>
          <TabsContent value="events" className="mt-0 min-h-0 flex-1 overflow-auto">
            <GalleryGrid
              images={EVENTS_IMAGES}
              altPrefix="Event photography"
              onOpen={(i) => openLightbox(i, EVENTS_IMAGES)}
            />
          </TabsContent>
          <TabsContent value="construction" className="mt-0 min-h-0 flex-1 overflow-auto">
            <p className="mb-6 text-center text-sm text-white">
              Over 15 years of experience in construction—documenting progress with clarity and precision.
            </p>
            <GalleryGrid
              images={CONSTRUCTION_IMAGES}
              altPrefix="Construction progress photography"
              onOpen={(i) => openLightbox(i, CONSTRUCTION_IMAGES)}
            />
          </TabsContent>
        </Tabs>
      </div>

      {lightboxOpen && (
        <Lightbox
          open={lightboxOpen}
          close={() => setLightboxOpen(false)}
          index={lightboxIndex}
          slides={currentSlides.map((s) => ({ src: s.src }))}
          plugins={[Fullscreen]}
        />
      )}
    </div>
  );
}
