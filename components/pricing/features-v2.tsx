import CounterNumberOnScroll from '@/components/animation/counter-number-on-scroll';
import RevealAnimation from '@/components/animation/reveal-animation';
import Badge from '@/components/shared/ui/badge/badge';
import checkCircle from '@/public/images/icons/check-circle.svg';
import thumbsUp from '@/public/images/icons/thumbs-up.svg';
import users from '@/public/images/icons/users.svg';
import Image from 'next/image';

const FeaturesV2 = () => {
  return (
    <section className="pt-14 pb-14 md:pt-16 md:pb-16 lg:pt-[88px] lg:pb-[88px] xl:pt-[100px] xl:pb-[100px]">
      <div className="main-container">
        <div className="mb-[70px] space-y-5 text-center">
          <RevealAnimation delay={0.2}>
            <div className="flex items-center justify-center">
              <Badge text="Why Nexsas" />
            </div>
          </RevealAnimation>
          <div className="space-y-3">
            <RevealAnimation delay={0.3}>
              <h2>Results that speak for themselves</h2>
            </RevealAnimation>
            <RevealAnimation delay={0.4}>
              <p className="mx-auto max-w-[744px]">
                We combine UI/UX design, web development, brand strategy, and digital marketing to
                help ambitious brands launch faster and grow with confidence.
              </p>
            </RevealAnimation>
          </div>
        </div>
        <RevealAnimation delay={0.5}>
          <div className="flex flex-col space-y-8 rounded-[20px] bg-secondary py-6 md:flex-row md:space-y-0">
            <div className="flex-1 space-y-6 py-6 max-md:border-b max-md:border-b-accent/20 md:border-r md:border-r-accent/20">
              <figure className="mx-auto flex h-[52px] w-20 items-center justify-center rounded-full bg-ns-yellow px-7 py-3.5">
                <Image src={checkCircle} alt="Projects delivered" className="size-6" />
              </figure>
              <div className="space-y-2 text-center">
                <h3 className="text-heading-6 flex items-center justify-center font-normal text-white">
                  <CounterNumberOnScroll value={150} />+ projects delivered
                </h3>
                <p className="mx-auto max-w-[274px] text-accent/60">
                  Websites, brand systems, and campaigns shipped for clients worldwide.
                </p>
              </div>
            </div>
            <div className="flex-1 space-y-6 py-6 max-md:border-b max-md:border-b-accent/20 md:border-r md:border-r-accent/20">
              <figure className="mx-auto flex h-[52px] w-20 items-center justify-center rounded-full bg-ns-cyan px-7 py-3.5">
                <Image src={users} alt="Client retention" className="size-6" />
              </figure>
              <div className="space-y-2 text-center">
                <h3 className="text-heading-6 flex items-center justify-center font-normal text-white">
                  <CounterNumberOnScroll value={98} />% client retention
                </h3>
                <p className="mx-auto max-w-[274px] text-accent/60">
                  Long-term partnerships built on trust, transparency, and consistent results.
                </p>
              </div>
            </div>
            <div className="flex-1 space-y-6 py-6">
              <figure className="mx-auto flex h-[52px] w-20 items-center justify-center rounded-full bg-ns-red px-7 py-3.5">
                <Image src={thumbsUp} alt="Faster launch cycles" className="size-6" />
              </figure>
              <div className="space-y-2 text-center">
                <h3 className="text-heading-6 flex items-center justify-center font-normal text-white">
                  <CounterNumberOnScroll value={3} />X faster launch cycles
                </h3>
                <p className="mx-auto max-w-[274px] text-accent/60">
                  Integrated teams that cut handoff delays and get you to market sooner.
                </p>
              </div>
            </div>
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
};

export default FeaturesV2;
