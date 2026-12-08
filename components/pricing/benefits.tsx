import RevealAnimation from '@/components/animation/reveal-animation';
import Badge from '@/components/shared/ui/badge/badge';
import img30 from '@/public/images/ns-img-30.png';
import img36 from '@/public/images/ns-img-36.png';
import img37 from '@/public/images/ns-img-37.png';
import img38 from '@/public/images/ns-img-38.png';
import img39 from '@/public/images/ns-img-39.png';
import img40 from '@/public/images/ns-img-40.png';
import img41 from '@/public/images/ns-img-41.png';
import Image from 'next/image';

const benefits = [
  {
    icon: 'ns-shape-8',
    title: 'Partnership',
    description:
      'Dedicated strategists who learn your business and stay aligned from kickoff to launch.',
  },
  {
    icon: 'ns-shape-46',
    title: 'Delivery',
    description: 'Clear timelines, weekly check-ins, and on-time handoffs you can plan around.',
  },
  {
    icon: 'ns-shape-47',
    title: 'Strategy',
    description: 'Every deliverable is shaped by your audience, positioning, and business goals.',
  },
];

const Benefits = () => {
  return (
    <section className="py-[100px]">
      <div className="main-container">
        <div className="flex flex-col items-center justify-between gap-x-[70px] md:flex-row-reverse">
          <div className="w-full md:w-1/2">
            <div className="mb-13">
              <RevealAnimation delay={0.2}>
                <div className="flex items-start">
                  <Badge text="Benefits" />
                </div>
              </RevealAnimation>
              <RevealAnimation delay={0.3}>
                <h2 className="text-heading-2 mb-3">
                  A partner invested in your brand&apos;s growth
                </h2>
              </RevealAnimation>
              <RevealAnimation delay={0.4}>
                <p className="lg:max-w-[596px]">
                  From first wireframe to launch day, Nexsas brings design, development, and
                  marketing under one roof—so your team moves faster with a single creative partner.
                </p>
              </RevealAnimation>
            </div>
            <ul className="list-none">
              {benefits.map((benefit, index) => (
                <RevealAnimation key={benefit.title} delay={0.5 + index * 0.1}>
                  <li className="flex items-center gap-3 py-2">
                    <div>
                      <span className={`${benefit.icon} text-secondary text-[36px]`} />
                    </div>
                    <div>
                      <p className="text-secondary font-medium">{benefit.title}</p>
                      <p className="text-tagline-2 text-secondary/60">{benefit.description}</p>
                    </div>
                  </li>
                </RevealAnimation>
              ))}
            </ul>
          </div>

          <div className="relative w-full md:w-1/2">
            <RevealAnimation delay={0.4}>
              <figure className="h-auto max-w-[452px] justify-self-end">
                <Image
                  src={img30}
                  alt="features Images"
                  className="block h-full w-full object-cover object-center"
                />
              </figure>
            </RevealAnimation>

            <div className="absolute top-[55%] -left-[8.5%] z-20 flex flex-col items-center">
              <RevealAnimation delay={0.5}>
                <figure className="h-[74px] max-w-[320px] self-end overflow-hidden rounded-2xl">
                  <Image
                    src={img36}
                    alt="Sub features"
                    className="shadow-3 block h-auto w-full object-cover object-center"
                  />
                </figure>
              </RevealAnimation>
              <RevealAnimation delay={0.6}>
                <figure className="my-3 h-[74px] max-w-[320px] overflow-hidden rounded-2xl">
                  <Image
                    src={img37}
                    alt="Sub features"
                    className="shadow-3 block h-auto w-full object-cover object-center"
                  />
                </figure>
              </RevealAnimation>
              <RevealAnimation delay={0.7}>
                <figure className="relative z-40 max-h-[72px] max-w-[300px] overflow-hidden rounded-2xl">
                  <Image
                    src={img38}
                    alt="Sub features"
                    className="shadow-2 block h-auto w-full object-cover object-center"
                  />
                </figure>
              </RevealAnimation>
              <RevealAnimation delay={0.8}>
                <figure className="z-30 -mt-[37px] max-h-[72px] max-w-[280px] overflow-hidden rounded-2xl">
                  <Image
                    src={img39}
                    alt="Sub features"
                    className="shadow-2 block h-auto w-full object-cover object-center"
                  />
                </figure>
              </RevealAnimation>
              <RevealAnimation delay={0.9}>
                <figure className="z-20 -mt-[37px] max-h-[72px] max-w-[260px] overflow-hidden rounded-2xl">
                  <Image
                    src={img40}
                    alt="Sub features"
                    className="shadow-2 block h-auto w-full object-cover object-center"
                  />
                </figure>
              </RevealAnimation>
              <RevealAnimation delay={1}>
                <figure className="-mt-[37px] max-h-[72px] max-w-[240px] overflow-hidden rounded-2xl">
                  <Image
                    src={img41}
                    alt="Sub features"
                    className="shadow-2 block h-auto w-full object-cover object-center"
                  />
                </figure>
              </RevealAnimation>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
