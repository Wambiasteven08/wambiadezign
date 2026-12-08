'use client';

import RevealAnimation from '@/components/animation/reveal-animation';
import AuthSocialButtons from '@/components/authentication/auth-social-buttons';
import ButtonPrimarySubmit from '@/components/shared/ui/button/button-primary-submit';
import signupBg from '@/public/images/ns-img-373.jpg';
import Image from 'next/image';
import Link from 'next/link';

const Signup = () => {
  return (
    <section className="pt-30 pb-17.5 lg:pt-45 lg:pb-25">
      <div className="main-container">
        <div className="mx-auto w-full max-w-280">
          <div className="flex items-stretch justify-center gap-16">
            <RevealAnimation
              delay={0.1}
              asChild={false}
              className="bg-background-1 mx-auto w-full max-w-100 rounded-[20px] px-8 py-14"
            >
              <div className="mb-8 space-y-2 text-center">
                <h2 className="text-heading-5 text-secondary font-normal">
                  Create your Nexsas account
                </h2>
                <p className="text-tagline-2 text-secondary/60 font-normal">
                  Set up a demo client portal account to explore project updates, deliverables, and
                  agency collaboration features.
                </p>
              </div>

              <form
                onSubmit={(event) => {
                  event.preventDefault();
                }}
              >
                <fieldset className="mb-4 space-y-2">
                  <label
                    htmlFor="signup-username"
                    className="text-tagline-2 text-secondary block font-medium select-none"
                  >
                    Full name
                  </label>
                  <input
                    type="text"
                    id="signup-username"
                    name="username"
                    autoComplete="name"
                    className="border-stroke-3 text-tagline-2 text-secondary placeholder:text-tagline-2 placeholder:text-secondary/60 shadow-1 focus:border-primary-500 h-12 w-full rounded-full border bg-surface px-[18px] py-3 font-normal placeholder:font-normal focus:outline-none"
                    placeholder="Your name or company"
                    required
                  />
                </fieldset>

                <fieldset className="mb-4 space-y-2">
                  <label
                    htmlFor="signup-email"
                    className="text-tagline-2 text-secondary block font-medium select-none"
                  >
                    Your email
                  </label>
                  <input
                    type="email"
                    id="signup-email"
                    name="email"
                    autoComplete="email"
                    className="border-stroke-3 text-tagline-2 text-secondary placeholder:text-tagline-2 placeholder:text-secondary/60 shadow-1 focus:border-primary-500 h-12 w-full rounded-full border bg-surface px-[18px] py-3 font-normal placeholder:font-normal focus:outline-none"
                    placeholder="Email address"
                    required
                  />
                </fieldset>

                <fieldset className="mb-4 space-y-2">
                  <label
                    htmlFor="signup-password"
                    className="text-tagline-2 text-secondary block font-medium select-none"
                  >
                    Password
                  </label>
                  <input
                    type="password"
                    id="signup-password"
                    name="password"
                    autoComplete="new-password"
                    className="border-stroke-3 text-tagline-2 text-secondary placeholder:text-tagline-2 placeholder:text-secondary/60 shadow-1 focus:border-primary-500 h-12 w-full rounded-full border bg-surface px-[18px] py-3 font-normal placeholder:font-normal focus:outline-none"
                    placeholder="At least 8 characters"
                    required
                  />
                </fieldset>

                <fieldset className="mb-3 space-y-2">
                  <label
                    htmlFor="signup-confirm-password"
                    className="text-tagline-2 text-secondary block font-medium select-none"
                  >
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    id="signup-confirm-password"
                    name="confirm-password"
                    autoComplete="new-password"
                    className="border-stroke-3 text-tagline-2 text-secondary placeholder:text-tagline-2 placeholder:text-secondary/60 shadow-1 focus:border-primary-500 h-12 w-full rounded-full border bg-surface px-[18px] py-3 font-normal placeholder:font-normal focus:outline-none"
                    placeholder="Re-enter your password"
                    required
                  />
                </fieldset>

                <div className="mt-8">
                  <ButtonPrimarySubmit text="Create account" className="w-full" />
                </div>
              </form>

              <div>
                <p className="text-tagline-2 text-secondary mt-5 flex items-center justify-center gap-1 text-center font-normal">
                  Already have an account?
                  <Link href="/login" className="footer-link-v2 text-tagline-1 font-medium">
                    Sign in to your portal
                  </Link>
                </p>
              </div>

              <div className="py-8 text-center">
                <p className="text-tagline-2 text-secondary font-normal">Or</p>
              </div>

              <AuthSocialButtons />
            </RevealAnimation>

            <RevealAnimation
              delay={0.2}
              direction="up"
              className="hidden min-w-0 flex-1 self-stretch lg:block"
            >
              <figure className="h-full w-full max-w-164 overflow-hidden rounded-[20px]">
                <Image src={signupBg} alt="signup-bg" className="size-full object-cover" />
              </figure>
            </RevealAnimation>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Signup;
