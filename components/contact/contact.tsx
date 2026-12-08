import RevealAnimation from '@/components/animation/reveal-animation';
import ContactForm from '@/components/contact/contact-form';
import homeIcon from '@/public/images/icons/home-fmp.svg';
import mailIcon from '@/public/images/icons/mail-open.svg';
import phoneIcon from '@/public/images/icons/phone-right.svg';
import overlay498 from '@/public/images/ns-img-498.png';
import overlay509 from '@/public/images/ns-img-509.png';
import overlay510 from '@/public/images/ns-img-510.png';
import Image from 'next/image';

const Contact = () => {
  return (
    <section
      className="pt-32 pb-14 sm:pt-36 md:pt-42 md:pb-16 lg:pb-20 xl:pt-[180px] xl:pb-[100px]"
      aria-label="Contact Information and Form"
    >
      <div className="main-container">
        <div className="space-y-[70px]">
          <div className="mx-auto max-w-[680px] space-y-3 text-center">
            <RevealAnimation delay={0.2}>
              <h2>Let&apos;s start your next project</h2>
            </RevealAnimation>
            <RevealAnimation delay={0.3}>
              <p>
                Have a website to build, a brand to refresh, or a campaign to launch? Tell us about
                your goals and we&apos;ll get back to you within one business day.
              </p>
            </RevealAnimation>
          </div>

          <div className="flex flex-col items-center justify-center gap-10 lg:flex-row lg:items-start lg:gap-8 xl:gap-[70px]">
            <RevealAnimation delay={0.4} asChild={false} className="flex flex-col gap-8 md:flex-row lg:flex-col">
              <div className="bg-secondary relative w-full space-y-6 overflow-hidden rounded-[20px] p-11 text-center md:max-w-[371px]">
                <figure className="pointer-events-none absolute top-[-187px] left-[174px] size-[350px] -rotate-[78deg] overflow-hidden select-none">
                  <Image src={overlay510} alt="Decorative gradient overlay" className="size-full object-cover" />
                </figure>
                <figure className="mx-auto size-10 overflow-hidden">
                  <Image src={homeIcon} alt="Office location icon" className="size-full object-cover" />
                </figure>
                <div className="space-y-2.5">
                  <p className="text-heading-6 text-accent">Visit Our Studio</p>
                  <p className="text-accent/60">2464 Royal Ln. Mesa, New Jersey 45463</p>
                </div>
              </div>

              <div className="bg-secondary relative w-full overflow-hidden rounded-[20px] p-11 text-center md:max-w-[371px]">
                <figure className="pointer-events-none absolute top-[-206px] left-[-36px] size-[350px] rotate-[62deg] overflow-hidden select-none">
                  <Image src={overlay509} alt="Decorative gradient overlay" className="size-full object-cover" />
                </figure>
                <div className="space-y-6">
                  <figure className="mx-auto size-10 overflow-hidden">
                    <Image src={mailIcon} alt="Email icon" className="size-full object-cover" />
                  </figure>
                  <div className="space-y-2.5">
                    <p className="text-heading-6 text-accent">Start a Conversation</p>
                    <p className="text-accent/60">
                      <a href="mailto:hello@nexsas.com">hello@nexsas.com</a>
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-secondary relative w-full overflow-hidden rounded-[20px] p-11 text-center md:max-w-[371px]">
                <figure className="pointer-events-none absolute top-[-264px] left-[-255px] size-[450px] select-none">
                  <Image src={overlay498} alt="Decorative gradient overlay" />
                </figure>
                <div className="space-y-6">
                  <figure className="mx-auto size-10 overflow-hidden">
                    <Image src={phoneIcon} alt="Phone icon" className="size-full object-cover" />
                  </figure>
                  <div className="space-y-2.5">
                    <p className="text-heading-6 text-accent">Talk to Our Team</p>
                    <p className="text-accent/60">
                      <a href="tel:+391035256845933">+391 (0)35 2568 4593</a>
                    </p>
                  </div>
                </div>
              </div>
            </RevealAnimation>

            <RevealAnimation delay={0.3} asChild={false} className="mx-auto w-full max-w-[847px] rounded-4xl bg-white p-6 md:p-8 lg:p-11">
              <ContactForm />
            </RevealAnimation>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
