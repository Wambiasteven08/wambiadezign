'use client';

import RevealAnimation from '@/components/animation/reveal-animation';
import AuthSocialButtons from '@/components/authentication/auth-social-buttons';
import ButtonPrimarySubmit from '@/components/shared/ui/button/button-primary-submit';
import loginBg from '@/public/images/ns-img-372.jpg';
import Image from 'next/image';
import Link from 'next/link';

const Login = () => {
  return (
    <section className="pt-30 pb-17.5 lg:pt-45 lg:pb-25">
      <div className="main-container">
        <div className="mx-auto w-full max-w-280">
          <div className="flex items-stretch justify-center gap-16">
            <RevealAnimation
              delay={0.1}
              asChild={false}
              className="bg-background-1 w-full max-w-100 rounded-[20px] px-8 py-14"
            >
              <div className="mb-8 space-y-2 text-center">
                <h2 className="text-heading-5 text-secondary font-normal">
                  Access your client portal
                </h2>
                <p className="text-tagline-2 text-secondary/60 font-normal">
                  Sign in to review project updates, shared files, and messages from the Nexsas
                  team.
                </p>
              </div>

              <form
                onSubmit={(event) => {
                  event.preventDefault();
                }}
                className="mb-6"
              >
                <fieldset className="mb-4 space-y-2">
                  <label
                    htmlFor="login-email"
                    className="text-tagline-2 text-secondary block font-medium select-none"
                  >
                    Your email
                  </label>
                  <input
                    type="email"
                    id="login-email"
                    name="email"
                    autoComplete="email"
                    className="border-stroke-3 text-tagline-2 text-secondary placeholder:text-tagline-2 placeholder:text-secondary/60 shadow-1 focus:border-primary-500 h-12 w-full rounded-full border bg-surface px-[18px] py-3 font-normal placeholder:font-normal focus:outline-none"
                    placeholder="Email address"
                    required
                  />
                </fieldset>

                <fieldset className="mb-3 space-y-2">
                  <label
                    htmlFor="login-password"
                    className="text-tagline-2 text-secondary block font-medium select-none"
                  >
                    Password
                  </label>
                  <input
                    type="password"
                    id="login-password"
                    name="password"
                    autoComplete="current-password"
                    className="border-stroke-3 text-tagline-2 text-secondary placeholder:text-tagline-2 placeholder:text-secondary/60 shadow-1 focus:border-primary-500 h-12 w-full rounded-full border bg-surface px-[18px] py-3 font-normal placeholder:font-normal focus:outline-none"
                    placeholder="At least 8 characters"
                    required
                  />
                </fieldset>

                <div className="flex items-center justify-between">
                  <label className="inline-flex cursor-pointer items-center gap-2">
                    <input type="checkbox" name="remember" className="peer sr-only" />
                    <span className="border-stroke-3 after:bg-primary-500 peer-checked:border-primary-500 relative size-5 cursor-pointer rounded-full border after:absolute after:top-1/2 after:left-1/2 after:size-3 after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-full after:opacity-0 peer-checked:after:opacity-100" />
                    <span className="text-tagline-2 text-secondary font-medium select-none">
                      Remember me
                    </span>
                  </label>

                  <Link
                    href="/contact"
                    className="text-tagline-2 text-secondary font-medium underline"
                  >
                    Forgot password?
                  </Link>
                </div>

                <div className="mt-8">
                  <ButtonPrimarySubmit text="Log In" className="w-full" />
                </div>
              </form>

              <div>
                <p className="text-tagline-2 text-secondary flex items-center justify-center gap-1 text-center font-normal">
                  Need portal access?
                  <Link href="/signup" className="footer-link-v2 text-tagline-1 font-medium">
                    Create your Nexsas account
                  </Link>
                </p>
                <div className="py-8 text-center">
                  <p className="text-tagline-2 text-secondary font-normal">Or</p>
                </div>
                <AuthSocialButtons />
              </div>
            </RevealAnimation>

            <RevealAnimation
              delay={0.2}
              direction="up"
              asChild={false}
              className="relative hidden min-w-0 flex-1 self-stretch lg:block"
            >
              <figure className="absolute inset-0 max-w-164 overflow-hidden rounded-[20px]">
                <Image
                  src={loginBg}
                  alt="login-bg"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 656px, 100vw"
                />
              </figure>
            </RevealAnimation>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Login;
