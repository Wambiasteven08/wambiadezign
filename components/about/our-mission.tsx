import RevealAnimation from '@/components/animation/reveal-animation';
import Badge from '@/components/shared/ui/badge/badge';
import authorBg from '@/public/images/ns-author-avatar-bg.png';
import avatar1 from '@/public/images/ns-avatar-1.png';
import avatar2 from '@/public/images/ns-avatar-2.png';
import avatar3 from '@/public/images/ns-avatar-3.png';
import img366 from '@/public/images/ns-img-366.png';
import img496 from '@/public/images/ns-img-496.png';
import Image from 'next/image';

const avatars = [avatar1, avatar2, avatar3];

const OurMission = () => {
  return (
    <section className="pt-14 pb-20 md:pt-16 md:pb-28 lg:pt-[88px] lg:pb-44 xl:pt-[100px] xl:pb-[200px]">
      <div className="main-container">
        <div className="grid grid-cols-12 items-center gap-y-14 xl:gap-x-28">
          <div className="col-span-12 mx-4 lg:col-span-6 xl:mx-0">
            <div className="space-y-3">
              <RevealAnimation delay={0.1}>
                <div className="flex items-start">
                  <Badge text="Our Mission" />
                </div>
              </RevealAnimation>
              <RevealAnimation delay={0.2}>
                <h2>Help brands grow through design, build, and marketing</h2>
              </RevealAnimation>
              <RevealAnimation delay={0.4}>
                <p>
                  Our mission is to give ambitious brands a creative and technical partner they can
                  count on. We unite UI/UX design, web development, brand strategy, and digital
                  marketing under one roof—so every project moves your business forward with purpose
                  and measurable impact.
                </p>
              </RevealAnimation>
            </div>
          </div>

          <div className="relative col-span-12 mx-4 lg:col-span-6 xl:mx-0">
            <RevealAnimation delay={0.5} useSpring duration={2.5}>
              <figure className="absolute top-[78%] left-1/2 z-20 max-w-[360px] -translate-x-1/2 overflow-hidden rounded-[12px]">
                <Image src={img366} alt="business growth card" className="block h-full w-full" />
              </figure>
            </RevealAnimation>

            <RevealAnimation delay={0.6}>
              <div className="shadow-2 relative z-10 flex h-full min-h-[380px] items-center justify-center overflow-hidden rounded-[20px] bg-surface/60 p-[26px] backdrop-blur-[20px]">
                <figure className="pointer-events-none absolute right-[-33%] bottom-[-54%] -z-10 w-full max-w-[500px] rotate-180 select-none max-[376px]:bottom-[-45%] md:right-[-30%] md:bottom-[-112%] md:max-w-[700px] lg:bottom-[-80%] xl:right-[-32%] xl:bottom-[-90%]">
                  <Image src={img496} alt="hero author bg" className="size-full object-cover" />
                </figure>

                <div className="-mt-20 text-center">
                  <div className="mb-4 flex items-center justify-center gap-4">
                    <div className="group flex -space-x-3.5">
                      {avatars.map((avatar, index) => (
                        <figure
                          key={index}
                          className="relative inline-block size-11 overflow-hidden rounded-full bg-linear-[156deg,_#FFF_32.92%,_#A585FF_91%] ring-3 ring-surface"
                        >
                          <Image src={avatar} alt="avatar" className="max-w-full" />
                          <Image
                            src={authorBg}
                            alt="avatar"
                            className="absolute top-0 left-0 -z-10"
                          />
                        </figure>
                      ))}
                      <div className="text-tagline-3 relative z-10 inline-flex size-12 items-center justify-center overflow-hidden rounded-full bg-ns-yellow font-medium text-secondary/80 ring-3 ring-surface">
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-500 group-hover:-translate-y-12 group-hover:translate-x-8"
                        >
                          <path
                            d="M6 18L18 6"
                            stroke="#F5F5F5"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M8.25 6H18V15.75"
                            stroke="#F5F5F5"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          className="absolute translate-y-6 -translate-x-12 transition-all duration-500 group-hover:-translate-x-[1px] group-hover:-translate-y-[2%]"
                        >
                          <path
                            d="M6 18L18 6"
                            stroke="#F5F5F5"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M8.25 6H18V15.75"
                            stroke="#F5F5F5"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <h6 className="mb-1 text-xl leading-[1.5] font-normal text-secondary">
                    150+ brands partnered
                  </h6>
                  <p className="text-secondary/60">
                    Trusted by growing businesses across industries
                  </p>
                </div>
              </div>
            </RevealAnimation>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurMission;
