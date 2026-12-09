import CounterNumberOnScroll from '@/components/animation/counter-number-on-scroll';
import RevealAnimation from '@/components/animation/reveal-animation';
import ButtonPrimary from '@/components/shared/ui/button/button-primary';
import img356 from '@/public/images/ns-img-356.png';
import img73 from '@/public/images/ns-img-73.png';
import Image from 'next/image';
import Link from 'next/link';

const points = ['Strategy Before Pixels', 'Craft Over Templates', 'Quality You Can Launch On'];

const FeaturesCardTwo = () => {
  return (
    <section className="pt-[200px] pb-28">
      <div className="main-container flex flex-col-reverse items-center gap-x-24 gap-y-12 overflow-hidden lg:flex-row">
        <div className="relative flex w-full justify-start md:flex-1 lg:w-auto">
          <RevealAnimation delay={0.2}>
            <Image
              src={img73}
              alt="Project results dashboard"
              className="h-auto w-full max-w-[450px]"
            />
          </RevealAnimation>
          <RevealAnimation delay={0.3} direction="right" offset={90}>
            <div className="text-heading-4 absolute top-[49%] right-[15%] flex max-h-[70px] max-w-[219px] items-center justify-center rounded-2xl bg-ns-yellow p-4">
              +
              <CounterNumberOnScroll value={340} />
              <span className="text-heading-6 ml-1">%</span>
            </div>
          </RevealAnimation>
          <RevealAnimation delay={0.5} direction="right" offset={100}>
            <figure className="shadow-10 absolute right-[17%] bottom-[15%] w-full max-w-[186px] overflow-hidden rounded-xl">
              <Image src={img356} alt="Client project preview" className="size-full object-cover" />
            </figure>
          </RevealAnimation>
        </div>
        <div className="flex flex-col md:flex-1 lg:items-start lg:text-left">
          <RevealAnimation delay={0.2}>
            <h2 className="mb-3">Built to deliver measurable results</h2>
          </RevealAnimation>
          <RevealAnimation delay={0.3}>
            <p className="mb-6">
              Every Wambia Dezign project is scoped around outcomes — stronger brand presence, higher
              conversions, and digital experiences that perform long after launch.
            </p>
          </RevealAnimation>
          <ul className="mb-10 space-y-2 md:mb-14 md:space-y-3.5">
            {points.map((point, index) => (
              <RevealAnimation key={point} delay={0.4 + index * 0.1}>
                <li className="text-tagline-1 flex items-center gap-3 font-medium">
                  <span className="flex size-[18px] items-center justify-center rounded-full bg-card">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="10"
                      height="8"
                      viewBox="0 0 10 8"
                      fill="none"
                      className="shrink-0"
                    >
                      <path
                        d="M4.31661 7.00605L9.74905 1.67144C10.0836 1.3459 10.0836 0.819702 9.74905 0.494158C9.41446 0.168614 8.87363 0.168614 8.53904 0.494158L3.7116 5.24012L1.46096 3.03807C1.12636 2.71253 0.585538 2.71253 0.250945 3.03807C-0.0836483 3.36362 -0.0836483 3.88982 0.250945 4.21536L3.1066 7.00605C3.27347 7.16841 3.49253 7.25 3.7116 7.25C3.93067 7.25 4.14974 7.16841 4.31661 7.00605Z"
                        fill="white"
                      />
                    </svg>
                  </span>
                  {point}
                </li>
              </RevealAnimation>
            ))}
          </ul>
          <RevealAnimation delay={0.7}>
            <div className="mx-auto w-auto max-w-full sm:w-auto md:mx-0">
              <Link href="/contact">
                <ButtonPrimary text="Talk to our team" />
              </Link>
            </div>
          </RevealAnimation>
        </div>
      </div>
    </section>
  );
};

export default FeaturesCardTwo;
