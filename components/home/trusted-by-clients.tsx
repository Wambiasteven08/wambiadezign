import RevealAnimation from '@/components/animation/reveal-animation';
import TextReveal from '@/components/animation/text-reveal';
import Badge from '@/components/shared/ui/badge/badge';
import { marqueeLogos } from '@/data/marquee-logos';
import Image from 'next/image';

// Selected clients shown in this section (matched by name from the client logo list)
const featured = ['Zoho', 'Kenya Railways', 'Sportsbet.io', 'WRC World Rally Championship'];
const featuredLogos = featured
  .map((name) => marqueeLogos.find((logo) => logo.alt === name))
  .filter((logo): logo is (typeof marqueeLogos)[number] => Boolean(logo));

const TrustedByClients = () => {
  return (
    <section className="py-18 md:py-28 xl:py-39">
      <div className="main-container">
        <div className="space-y-12 md:space-y-18">
          <div className="space-y-5">
            <RevealAnimation delay={0.1}>
              <div className="flex justify-center">
                <Badge text="Trusted by Clients" />
              </div>
            </RevealAnimation>
            <div className="space-y-4 text-center">
              <TextReveal delay={0.2}>
                <h2 className="mx-auto max-w-[760px]">Trusted to bring ideas to life.</h2>
              </TextReveal>
              <TextReveal delay={0.3}>
                <p className="mx-auto max-w-[600px]">
                  We are proud to have worked alongside businesses, organisations and creative teams
                  to bring ideas and ambitions to life.
                </p>
              </TextReveal>
            </div>
          </div>

          <RevealAnimation delay={0.4}>
            <ul className="mx-auto grid max-w-[1040px] grid-cols-2 border-stroke-1 md:grid-cols-4 md:divide-x md:divide-stroke-1 md:border-y">
              {featuredLogos.map((logo) => (
                <li
                  key={logo.alt}
                  className="flex h-32 items-center justify-center px-6 md:h-40"
                >
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    style={{ height: Math.round(logo.height * 1.35) }}
                    className="w-auto max-w-full object-contain opacity-75 transition-opacity duration-300 hover:opacity-100"
                  />
                </li>
              ))}
            </ul>
          </RevealAnimation>
        </div>
      </div>
    </section>
  );
};

export default TrustedByClients;
