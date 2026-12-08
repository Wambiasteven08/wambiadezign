'use client';

import ButtonPrimary from '@/components/shared/ui/button/button-primary';
import Link from 'next/link';
import { type FormEvent } from 'react';

const fields = [
  { id: 'name', label: 'Your name', type: 'text', placeholder: 'Enter your name' },
  {
    id: 'company-name',
    label: 'Company name',
    type: 'text',
    placeholder: 'Your company or organization',
  },
  {
    id: 'project-details',
    label: 'Project or inquiry details',
    type: 'text',
    placeholder: 'Briefly describe your project or question',
  },
  { id: 'email', label: 'Email address', type: 'email', placeholder: 'Enter your email address' },
];

const PrivacyForm = () => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-[20px] bg-surface p-6 lg:p-[42px]">
      {fields.map((field) => (
        <fieldset key={field.id} className="mb-8 space-y-2">
          <label htmlFor={field.id} className="text-tagline-1 block font-medium text-secondary">
            {field.label}
          </label>
          <input
            type={field.type}
            name={field.id}
            id={field.id}
            placeholder={field.placeholder}
            className="shadow-1 placeholder:text-tagline-1 block h-12 w-full rounded-full border border-stroke-3 bg-background-1 px-[18px] py-3 font-normal placeholder:font-normal placeholder:text-secondary/60 focus-visible:outline focus-visible:outline-primary-500"
          />
        </fieldset>
      ))}

      <fieldset className="mt-4 mb-4 flex items-center gap-2">
        <label htmlFor="agree-terms" className="flex items-center gap-x-3">
          <input id="agree-terms" type="checkbox" className="peer sr-only" required />
          <span className="relative size-4 cursor-pointer rounded-full border border-stroke-3 after:absolute after:top-1/2 after:left-1/2 after:size-2.5 after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-full after:bg-primary-500 after:opacity-0 peer-checked:border-primary-500 peer-checked:after:opacity-100" />
        </label>
        <label htmlFor="agree-terms" className="text-tagline-3 cursor-pointer text-secondary/60">
          I agree with the{' '}
          <Link href="/terms-conditions" className="text-tagline-3 text-primary-400 underline">
            terms and conditions
          </Link>
        </label>
      </fieldset>

      <button type="submit" className="w-full">
        <ButtonPrimary text="Submit" className="w-full" />
      </button>
    </form>
  );
};

export default PrivacyForm;
