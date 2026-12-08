import RevealAnimation from '@/components/animation/reveal-animation';
import TextReveal from '@/components/animation/text-reveal';
import Badge from '@/components/shared/ui/badge/badge';
import ButtonPrimarySubmit from '@/components/shared/ui/button/button-primary-submit';

const Contact = () => {
  return (
    <section className="bg-background-2 pt-14 pb-14 md:pt-16 md:pb-16 lg:pt-[88px] lg:pb-[88px] xl:pt-[200px] xl:pb-[200px]">
      <div className="main-container space-y-[70px]">
        <div className="mx-auto max-w-[650px] space-y-5 text-center">
          <RevealAnimation delay={0.2}>
            <div className="flex items-center justify-center">
              <Badge text="Contact" />
            </div>
          </RevealAnimation>
          <div className="space-y-3">
            <TextReveal delay={0.3}>
              <h2>Tell us about your project</h2>
            </TextReveal>
          </div>
        </div>

        <RevealAnimation asChild={false} delay={0.4}>
          <div className="bg-background-3 mx-auto w-full max-w-[850px] rounded-[32px] p-6 lg:p-11">
            <form className="grid grid-cols-12 gap-y-8 sm:gap-x-8">
              <fieldset className="col-span-12 flex flex-col items-start justify-start gap-y-2 md:col-span-6">
                <label htmlFor="fullName" className="text-tagline-1 text-secondary font-medium">
                  Full Name
                </label>
                <input
                  type="text"
                  name="fullName"
                  id="fullName"
                  required
                  placeholder="Your name"
                  className="placeholder:text-tagline-1 border-stroke-3 focus-visible:outline-primary-500 w-full rounded-full border px-[18px] py-3 font-normal placeholder:font-normal focus-visible:outline"
                  aria-required="true"
                />
              </fieldset>

              <fieldset className="col-span-12 flex w-full flex-col items-start justify-start gap-2 md:col-span-6">
                <label htmlFor="emailAddress" className="text-tagline-1 text-secondary font-medium">
                  Email address
                </label>
                <input
                  type="email"
                  required
                  name="emailAddress"
                  id="emailAddress"
                  placeholder="you@company.com"
                  className="placeholder:text-tagline-1 border-stroke-3 focus-visible:outline-primary-500 w-full rounded-full border px-[18px] py-3 font-normal placeholder:font-normal focus-visible:outline"
                  aria-required="true"
                />
              </fieldset>

              <fieldset className="col-span-12 flex w-full flex-col items-start justify-start gap-2">
                <label htmlFor="messages" className="text-tagline-1 text-secondary font-medium">
                  Project details
                </label>
                <textarea
                  name="messages"
                  id="messages"
                  required
                  placeholder="Tell us about your goals, timeline, and budget range"
                  className="border-stroke-3 focus-visible:outline-primary-500 min-h-[207px] w-full resize-none rounded-xl border px-[18px] py-3 font-normal placeholder:font-normal focus-visible:outline"
                  aria-required="true"
                />
              </fieldset>

              <div className="col-span-12 mt-6 w-full">
                <ButtonPrimarySubmit text="Send inquiry" />
              </div>
            </form>
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
};

export default Contact;
