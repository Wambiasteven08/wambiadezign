import CounterNumberOnScroll from '@/components/animation/counter-number-on-scroll';
import RevealAnimation from '@/components/animation/reveal-animation';
import checkCircle from '@/public/images/icons/check-circle.svg';
import thumbsUp from '@/public/images/icons/thumbs-up.svg';
import users from '@/public/images/icons/users.svg';
import Image from 'next/image';

const Experience = () => {
  return (
    <section className="pt-14 pb-14 md:pt-16 md:pb-16 lg:pt-[88px] lg:pb-[88px] xl:pt-[100px] xl:pb-[200px]">
      <div className="main-container">
        <div className="mb-[70px] space-y-5 text-center">
          <div className="space-y-3">
            <RevealAnimation delay={0.1}>
              <h2>A decade of building brands and digital products</h2>
            </RevealAnimation>
            <RevealAnimation delay={0.2}>
              <p className="mx-auto max-w-[744px]">
                With more than ten years in the industry, Wambia Dezign has helped startups and established
                brands launch websites, campaigns, and identity systems that drive measurable growth.
              </p>
            </RevealAnimation>
          </div>
        </div>
        <RevealAnimation delay={0.3}>
          <div className="bg-card flex flex-col rounded-[20px] py-6 md:flex-row">
            <div className="max-md:border-b-accent/20 md:border-r-accent/20 flex-1 space-y-6 py-6 max-md:border-b md:border-r">
              <figure className="bg-ns-yellow mx-auto flex h-[52px] w-20 items-center justify-center rounded-full px-7 py-3.5">
                <Image src={checkCircle} alt="Project completed" className="size-6" />
              </figure>
              <div className="text-center">
                <h3 className="text-heading-6 flex items-center justify-center gap-0.5 font-normal text-white">
                  <span className="flex items-center gap-0.5">
                    <CounterNumberOnScroll value={80} />% Project completed
                  </span>
                </h3>
              </div>
            </div>
            <div className="max-md:border-b-accent/20 md:border-r-accent/20 flex-1 space-y-6 py-6 max-md:border-b md:border-r">
              <figure className="bg-ns-cyan mx-auto flex h-[52px] w-20 items-center justify-center rounded-full px-7 py-3.5">
                <Image src={users} alt="Team members" className="size-6" />
              </figure>
              <div className="text-center">
                <h3 className="text-heading-6 flex items-center justify-center gap-1 font-normal text-white">
                  <CounterNumberOnScroll value={25} />
                  Team members
                </h3>
              </div>
            </div>
            <div className="flex-1 space-y-6 py-6">
              <figure className="bg-ns-red mx-auto flex h-[52px] w-20 items-center justify-center rounded-full px-7 py-3.5">
                <Image src={thumbsUp} alt="Satisfied clients" className="size-6" />
              </figure>
              <div className="text-center">
                <h3 className="text-heading-6 flex items-center justify-center gap-1 font-normal text-white">
                  <CounterNumberOnScroll value={250} />
                  Satisfied clients
                </h3>
              </div>
            </div>
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
};

export default Experience;
