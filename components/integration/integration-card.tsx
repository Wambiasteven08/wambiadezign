import RevealAnimation from '@/components/animation/reveal-animation';
import IntegrationIcon from '@/components/integration/integration-icon';
import ButtonPrimary from '@/components/shared/ui/button/button-primary';
import { integrationIcons } from '@/data/integrations';
import confluence from '@/public/images/icons/confluence.svg';
import edge from '@/public/images/icons/edge.svg';
import figma from '@/public/images/icons/figma.svg';
import framer from '@/public/images/icons/framer.svg';
import gmail from '@/public/images/icons/gmail.svg';
import googleMeet from '@/public/images/icons/google-meet.svg';
import google from '@/public/images/icons/google.svg';
import marvel from '@/public/images/icons/marvel.svg';
import microsoft from '@/public/images/icons/microsoft.svg';
import msYammer from '@/public/images/icons/ms_yammer.svg';
import slack from '@/public/images/icons/slack.svg';
import snapchat from '@/public/images/icons/snapchat.svg';
import vl from '@/public/images/icons/vl.svg';
import Link from 'next/link';

const IntegrationCard = () => {
  return (
    <section className="pt-14 pb-20 md:pt-16 md:pb-28 lg:pt-[88px] lg:pb-44 xl:pt-[200px] xl:pb-[200px]">
      <RevealAnimation delay={0.1} offset={80} asChild={false}>
        <div className="relative z-10 mx-auto w-[95%] rounded-4xl bg-surface px-10 py-[70px] md:min-h-[740px] md:px-[75px] 2xl:max-w-[1440px]">
          <div className="relative z-10 mx-auto w-fit max-w-[410px] text-center lg:mt-20">
            <RevealAnimation delay={0.2}>
              <h2 className="mb-3">
                Tools &amp; tech <br className="hidden lg:block" />
                we work with.
              </h2>
            </RevealAnimation>
            <RevealAnimation delay={0.3}>
              <p className="mb-14">
                We build with the platforms and tools your team already uses — from design and
                collaboration to development, analytics, and deployment.
              </p>
            </RevealAnimation>
            <RevealAnimation delay={0.4}>
              <div className="flex items-center justify-center">
                <Link href="/contact" className="inline-block">
                  <ButtonPrimary text="Discuss your stack" />
                </Link>
              </div>
            </RevealAnimation>
          </div>

          {/* Desktop left column */}
          <div className="bottom-0 left-5 hidden lg:absolute lg:top-0 lg:bottom-auto lg:left-10 lg:block lg:w-1/2 lg:max-w-[400px] xl:left-20 2xl:left-0 2xl:max-w-[582px]">
            <div className="relative flex h-full flex-row flex-wrap gap-5 py-10 lg:flex-col lg:gap-[40px] lg:py-[70px] 2xl:ps-[70px]">
              <RevealAnimation delay={0.4} asChild={false}>
                <div className="flex gap-5 lg:ms-[60px] lg:gap-8 xl:ms-[100px] xl:gap-[75px]">
                  <IntegrationIcon src={googleMeet} alt="Google Meet" />
                </div>
              </RevealAnimation>
              <RevealAnimation delay={0.5} asChild={false}>
                <div className="flex gap-5 lg:gap-8 lg:self-start xl:gap-[75px]">
                  <IntegrationIcon src={gmail} alt="Gmail" />
                  <IntegrationIcon src={marvel} alt="Marvel" />
                </div>
              </RevealAnimation>
              <RevealAnimation delay={0.6} asChild={false}>
                <div className="flex gap-5 lg:ms-[60px] lg:gap-8 xl:ms-[100px] xl:gap-[75px]">
                  <IntegrationIcon src={confluence} alt="Confluence" />
                  <IntegrationIcon src={framer} alt="Framer" />
                </div>
              </RevealAnimation>
              <RevealAnimation delay={0.7} asChild={false}>
                <div className="flex gap-5 lg:ms-[100px] lg:gap-8 xl:ms-[185px] xl:gap-[75px]">
                  <IntegrationIcon src={vl} alt="VL" />
                  <IntegrationIcon src={edge} alt="Microsoft Edge" />
                </div>
              </RevealAnimation>
            </div>
          </div>

          {/* Desktop right column */}
          <div className="right-5 bottom-0 hidden lg:absolute lg:top-0 lg:right-10 lg:bottom-auto lg:block lg:w-1/2 lg:max-w-[400px] xl:right-28 2xl:right-0 2xl:max-w-[582px]">
            <div className="relative flex h-full flex-row flex-wrap gap-5 py-10 lg:flex-col lg:gap-[40px] lg:py-[70px] 2xl:pe-[70px]">
              <RevealAnimation delay={0.4} asChild={false}>
                <div className="flex lg:me-[60px] lg:self-end xl:me-[100px]">
                  <IntegrationIcon src={confluence} alt="Confluence" />
                </div>
              </RevealAnimation>
              <RevealAnimation delay={0.5} asChild={false}>
                <div className="flex gap-8 lg:gap-[50px] lg:self-end xl:gap-[75px]">
                  <IntegrationIcon src={slack} alt="Slack" />
                  <IntegrationIcon src={snapchat} alt="Snapchat" />
                </div>
              </RevealAnimation>
              <RevealAnimation delay={0.6} asChild={false}>
                <div className="flex gap-8 lg:me-[60px] lg:gap-[50px] lg:self-end xl:me-[100px] xl:gap-[75px]">
                  <IntegrationIcon src={google} alt="Google" />
                  <IntegrationIcon src={msYammer} alt="Microsoft Yammer" />
                </div>
              </RevealAnimation>
              <RevealAnimation delay={0.7} asChild={false}>
                <div className="flex gap-8 self-end lg:me-[100px] lg:gap-[50px] xl:me-[185px] xl:gap-[75px]">
                  <IntegrationIcon src={microsoft} alt="Microsoft" />
                  <IntegrationIcon src={figma} alt="Figma" />
                </div>
              </RevealAnimation>
            </div>
          </div>

          {/* Mobile list */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 px-6 sm:px-10 md:mt-20 lg:hidden">
            {integrationIcons.map((icon, index) => (
              <RevealAnimation
                key={`${icon.alt}-${index}`}
                delay={0.4 + Math.floor(index / 4) * 0.1}
                asChild={false}
              >
                <IntegrationIcon src={icon.src} alt={icon.alt} variant="mobile" />
              </RevealAnimation>
            ))}
          </div>
        </div>
      </RevealAnimation>
    </section>
  );
};

export default IntegrationCard;
