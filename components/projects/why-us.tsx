import AvatarItem from '@/components/animation/avatar-reveal/avatar-item';
import AvatarReveal from '@/components/animation/avatar-reveal/avatar-reveal';
import RevealAnimation from '@/components/animation/reveal-animation';
import { TextReveal } from '@/components/animation/text-reveal';
import ButtonPrimary from '@/components/shared/ui/button/button-primary';
import whyUsImage from '@/public/images/opai-img-475.jpg';
import avatar09 from '@/public/images/opai-avatar-img-09.png';
import avatar10 from '@/public/images/opai-avatar-img-10.png';
import avatar11 from '@/public/images/opai-avatar-img-11.png';
import avatar12 from '@/public/images/opai-avatar-img-12.png';
import Image from 'next/image';
import Link from 'next/link';

const avatars = [
  { src: avatar09, alt: 'Client avatar' },
  { src: avatar10, alt: 'Client avatar' },
  { src: avatar11, alt: 'Client avatar' },
  { src: avatar12, alt: 'Client avatar' },
];

const WhyUs = () => {
  return (
    <section className="overflow-hidden py-24 xl:py-32 2xl:py-44" aria-label="why us">
      <div className="main-container space-y-18">
        <div className="space-y-5">
          <div className="text-center">
            <TextReveal>
              <h2 className="inline-block text-center">
                Why <span className="text-secondary/40">Wambia Dezign?</span>
              </h2>
            </TextReveal>
          </div>
          <div className="flex items-center justify-center gap-x-4">
            <AvatarReveal className="flex -space-x-3" stagger={0.1} markers={false}>
              {avatars.map((avatar) => (
                <AvatarItem
                  key={avatar.src.src}
                  className="size-9 shrink-0 overflow-hidden rounded-full ring-2 ring-surface"
                >
                  <Image src={avatar.src} alt={avatar.alt} className="size-full object-cover" />
                </AvatarItem>
              ))}
              <AvatarItem>
                <div className="bg-background-13/50 z-5 flex size-9 shrink-0 items-center justify-center rounded-full ring-2 ring-surface backdrop-blur-[5.5px]">
                  <p className="text-tagline-4 text-secondary/80 font-normal">99+</p>
                </div>
              </AvatarItem>
            </AvatarReveal>
            <RevealAnimation delay={0.3}>
              <div>
                <p className="text-tagline-3 block font-medium">Trusted by 100+</p>
                <p className="text-tagline-4 text-secondary/60 font-normal">
                  Customers across the globe
                </p>
              </div>
            </RevealAnimation>
          </div>
        </div>

        <div className="grid grid-cols-12 items-center gap-y-8 lg:gap-x-8">
          <RevealAnimation delay={0.2} direction="left" asChild={false} className="col-span-12 lg:col-span-4">
            <div className="border-stroke-1 flex min-h-[347px] items-end rounded-xl border p-8">
              <h3 className="text-heading-6 lg:text-heading-5 font-normal">
                Save hours of design and rendering time
              </h3>
            </div>
          </RevealAnimation>

          <div className="col-span-12 space-y-8 lg:col-span-4">
            <RevealAnimation delay={0.3} direction="up" asChild={false}>
              <div className="border-stroke-1 flex min-h-[347px] items-end rounded-xl border p-8">
                <h3 className="text-heading-6 lg:text-heading-5 font-normal">
                  Scale visual content across formats, styles, and platforms
                </h3>
              </div>
            </RevealAnimation>
            <RevealAnimation delay={0.4} asChild={false}>
              <div className="border-stroke-1 flex min-h-[347px] items-end overflow-hidden rounded-xl border p-8">
                <h3 className="text-heading-6 lg:text-heading-5 font-normal">
                  Customize outputs with ease—no design background required
                </h3>
              </div>
            </RevealAnimation>
          </div>

          <RevealAnimation delay={0.4} direction="right" asChild={false} className="col-span-12 lg:col-span-4">
            <div className="border-stroke-1 group relative flex min-h-[347px] items-end overflow-hidden rounded-xl border p-8">
              <figure className="absolute inset-0 size-full">
                <Image src={whyUsImage} alt="" fill className="object-cover" />
              </figure>
              <div
                className="absolute inset-0 z-0 size-full scale-105 bg-[linear-gradient(232deg,rgba(13,16,23,0.00)_49.68%,rgba(13,16,23,0.60)_70.59%,#0D1017_84.77%)] transition-all duration-700 group-hover:scale-100"
                aria-hidden
              />
              <h3 className="text-heading-6 lg:text-heading-5 relative z-10 font-normal text-white">
                Save hours of design and rendering time
              </h3>
            </div>
          </RevealAnimation>
        </div>

        <RevealAnimation delay={0.1}>
          <div className="text-center">
            <Link href="/contact" className="inline-flex">
              <ButtonPrimary text="Talk to our team" />
            </Link>
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
};

export default WhyUs;
