'use client';

import ButtonPrimarySubmit from '@/components/shared/ui/button/button-primary-submit';
import Link from 'next/link';
import type { FormEvent } from 'react';

const ContactForm = () => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
        <div className="w-full space-y-2 lg:max-w-[364px]">
          <label htmlFor="fullname" className="text-tagline-2 text-secondary block font-medium">
            Your name
          </label>
          <input
            type="text"
            id="fullname"
            name="fullname"
            placeholder="Your full name"
            required
            autoComplete="name"
            className="border-stroke-3 bg-background-1 text-tagline-2 placeholder:text-secondary/60 focus:border-secondary placeholder:text-tagline-2 h-[48px] w-full rounded-full border px-[18px] py-3 font-normal placeholder:font-normal focus:outline-none xl:h-[41px]"
          />
        </div>

        <div className="w-full max-w-[364px] space-y-2">
          <label htmlFor="number" className="text-tagline-2 text-secondary block font-medium">
            Phone number
          </label>
          <input
            type="text"
            id="number"
            name="number"
            placeholder="Best number to reach you"
            required
            autoComplete="tel"
            className="border-stroke-3 bg-background-1 text-tagline-2 placeholder:text-secondary/60 focus:border-secondary placeholder:text-tagline-2 h-[48px] w-full rounded-full border px-[18px] py-3 font-normal placeholder:font-normal focus:outline-none xl:h-[41px]"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="email" className="text-tagline-2 text-secondary block font-medium">
          Email address
        </label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="you@company.com"
          required
          autoComplete="email"
          className="border-stroke-3 bg-background-1 text-tagline-2 placeholder:text-secondary/60 focus:border-secondary placeholder:text-tagline-2 h-[48px] w-full rounded-full border px-[18px] py-3 font-normal placeholder:font-normal focus:outline-none xl:h-[41px]"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="subject" className="text-tagline-2 text-secondary block font-medium">
          Project type
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          placeholder="e.g. Website redesign, brand refresh, marketing campaign"
          required
          className="border-stroke-3 bg-background-1 text-tagline-2 placeholder:text-secondary/60 focus:border-secondary placeholder:text-tagline-2 h-[48px] w-full rounded-full border px-[18px] py-3 font-normal placeholder:font-normal focus:outline-none xl:h-[41px]"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="text-tagline-2 text-secondary block font-medium">
          Tell us about your project
        </label>
        <textarea
          id="message"
          name="message"
          rows={7}
          placeholder="Share your goals, timeline, and any inspiration you have in mind"
          required
          className="border-stroke-3 bg-background-1 text-tagline-2 placeholder:text-secondary/60 focus:border-secondary placeholder:text-tagline-2 w-full rounded-xl border px-[18px] py-3 font-normal placeholder:font-normal focus:outline-none"
        />
      </div>

      <fieldset className="mb-4 flex items-center gap-2">
        <label htmlFor="terms" className="flex items-center gap-x-3">
          <input id="terms" type="checkbox" className="peer sr-only" required />
          <span className="border-stroke-3 after:bg-primary-500 peer-checked:border-primary-500 relative size-4 cursor-pointer rounded-full border after:absolute after:top-1/2 after:left-1/2 after:size-2.5 after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-full after:opacity-0 peer-checked:after:opacity-100" />
        </label>
        <label htmlFor="terms" className="text-tagline-3 text-secondary/60 cursor-pointer">
          I agree with the{' '}
          <Link href="/terms-conditions" className="text-primary-400 text-tagline-3 underline">
            terms and conditions
          </Link>
        </label>
      </fieldset>

      <ButtonPrimarySubmit text="Send inquiry" className="w-full" />
    </form>
  );
};

export default ContactForm;
