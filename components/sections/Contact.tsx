'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const INSTAGRAM_URL = 'https://instagram.com/mbgstudios';

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="flex min-h-full w-full flex-col items-center justify-center bg-black px-4 py-12 sm:px-6 md:py-20">
      <h2 className="text-sm font-medium tracking-[0.3em] text-white uppercase">
        Contact &amp; Booking
      </h2>
      <p className="mt-4 max-w-md text-center text-sm text-zinc-400">
        Send a booking enquiry or general message—we&apos;ll get back to you
        soon.
      </p>

      {submitted ? (
        <p className="mt-10 max-w-md text-center text-lg text-white">
          Thank you. We&apos;ll be in touch shortly.
        </p>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-10 w-full max-w-md space-y-6"
        >
          <div className="space-y-2">
            <Label htmlFor="contact-name" className="text-white">
              Name
            </Label>
            <Input
              id="contact-name"
              name="name"
              required
              placeholder="Your name"
              className="min-h-11 border-zinc-700 bg-zinc-900 text-white placeholder:text-zinc-500"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="contact-email" className="text-white">
              Email
            </Label>
            <Input
              id="contact-email"
              name="email"
              type="email"
              required
              placeholder="you@example.com"
              className="min-h-11 border-zinc-700 bg-zinc-900 text-white placeholder:text-zinc-500"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="contact-service" className="text-white">
              Service interest
            </Label>
            <Input
              id="contact-service"
              name="service"
              placeholder="e.g. Studio, Events, Construction Progress"
              className="min-h-11 border-zinc-700 bg-zinc-900 text-white placeholder:text-zinc-500"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="contact-message" className="text-white">
              Message
            </Label>
            <Textarea
              id="contact-message"
              name="message"
              rows={4}
              required
              placeholder="Preferred dates, project details, or how we can help"
              className="min-h-11 resize-none border-zinc-700 bg-zinc-900 text-white placeholder:text-zinc-500"
            />
          </div>
          <Button
            type="submit"
            className="min-h-11 w-full bg-white text-black hover:bg-zinc-200"
          >
            Send message
          </Button>
        </form>
      )}

      <div className="mt-12 flex flex-col items-center gap-2">
        <span className="text-sm text-white">Follow us</span>
        <Link
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 items-center gap-2 px-2 text-white transition-colors hover:text-white"
          aria-label="Instagram"
        >
          <Instagram className="h-5 w-5" />
          <span className="text-sm font-medium">@mbgstudios</span>
        </Link>
      </div>
    </div>
  );
}
