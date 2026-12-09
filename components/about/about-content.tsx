import RevealAnimation from '@/components/animation/reveal-animation';
import Badge from '@/components/shared/ui/badge/badge';
import { marqueeLogos } from '@/data/marquee-logos';

/* ---------------------------------------------------------------
   Wambia Dezign – About page content
   Edit the text in the arrays below to update the page.
---------------------------------------------------------------- */

const introParagraphs = [
  'We are Wambia Dezign, an independent creative and digital studio driven by curiosity, imagination and a passion for purposeful design.',
  'We believe every brand, idea and experience has a story worth telling. Our work brings together strategy, creativity and technology to transform ideas into meaningful visual and digital experiences.',
  'From building distinctive brand identities to designing digital platforms, publications and creative campaigns, we partner with businesses and organisations to explore possibilities, solve challenges and create work that makes an impression.',
  "For us, it's never just about the final outcome. It's about the thinking, exploration and collaboration that make the journey worthwhile.",
];

const missionVision = [
  {
    label: 'Our Mission',
    text: 'To empower businesses and organisations through thoughtful design, strategic creativity and innovative digital solutions that help them communicate better, connect with their audiences and grow.',
  },
  {
    label: 'Our Vision',
    text: 'To be an impactful creative studio shaping meaningful brands, inspiring ideas and digital experiences through creativity, innovation and purposeful design.',
  },
];

const philosophy = [
  'We believe great design starts with curiosity and grows through exploration. Every project presents an opportunity to challenge perspectives, discover new possibilities and create something meaningful.',
  "We don't believe in one-size-fits-all solutions. We take time to understand every idea, its purpose and the people it is intended to reach. Because the best creative work is not simply seen; it's understood, experienced and remembered.",
];

const values = [
  {
    title: 'Creativity',
    text: 'We embrace curiosity, experimentation and fresh perspectives to create work that stands out.',
  },
  {
    title: 'Purpose',
    text: 'We believe every creative decision should have intention, meaning and a reason behind it.',
  },
  {
    title: 'Collaboration',
    text: 'We value shared ideas, open conversations and meaningful partnerships. Great things happen when we create together.',
  },
  {
    title: 'Excellence',
    text: 'We are committed to thoughtful execution, attention to detail and delivering work we can stand behind.',
  },
  {
    title: 'Growth',
    text: 'We remain curious, adaptable and open to learning. Every project is another opportunity to evolve.',
  },
];

const cardClass =
  'h-full rounded-2xl border border-stroke-1 bg-background-2 p-6 md:p-8 backdrop-blur-[2px]';

/* ---------- Sections ---------- */

export const AboutIntro = () => (
  <section className="pt-32 pb-16 sm:pt-36 md:pt-42 md:pb-20 xl:pt-[180px] xl:pb-28">
    <div className="main-container">
      <div className="mx-auto max-w-[920px] text-center">
        <RevealAnimation delay={0.1}>
          <div className="mb-6 flex items-center justify-center">
            <Badge text="About us" />
          </div>
        </RevealAnimation>
        <RevealAnimation delay={0.2}>
          <h1 className="mx-auto">It&apos;s a creative journey.</h1>
        </RevealAnimation>
        <RevealAnimation delay={0.3}>
          <p className="text-heading-6 md:text-heading-5 mx-auto mt-5 max-w-[720px] font-normal text-secondary/80">
            Every idea has a starting point. We help shape what comes next.
          </p>
        </RevealAnimation>
      </div>

      <div className="mx-auto mt-14 max-w-[760px] space-y-6 text-center md:mt-20">
        {introParagraphs.map((text, index) => (
          <RevealAnimation key={index} delay={0.2 + index * 0.1}>
            <p className="text-tagline-1 mx-auto max-w-none">{text}</p>
          </RevealAnimation>
        ))}
        <RevealAnimation delay={0.6}>
          <p className="text-heading-6 max-w-none pt-2 font-medium text-secondary">
            It&apos;s a Creative Journey. And we&apos;d love to be part of yours.
          </p>
        </RevealAnimation>
      </div>
    </div>
  </section>
);

export const AboutMissionVision = () => (
  <section className="py-16 md:py-20 xl:py-28">
    <div className="main-container">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {missionVision.map((item, index) => (
          <RevealAnimation key={item.label} delay={0.2 + index * 0.1}>
            <article className={`${cardClass} md:p-10`}>
              <div className="mb-6 flex items-start">
                <Badge text={item.label} />
              </div>
              <p className="text-heading-6 md:text-heading-5 max-w-none font-normal text-secondary">
                {item.text}
              </p>
            </article>
          </RevealAnimation>
        ))}
      </div>
    </div>
  </section>
);

export const AboutPhilosophy = () => (
  <section className="py-16 md:py-20 xl:py-28">
    <div className="main-container">
      <div className="grid grid-cols-12 gap-y-8 lg:gap-x-16">
        <div className="col-span-12 text-center lg:col-span-5 lg:text-left">
          <RevealAnimation delay={0.1}>
            <div className="mb-5 flex justify-center lg:justify-start">
              <Badge text="Our Philosophy" />
            </div>
          </RevealAnimation>
          <RevealAnimation delay={0.2}>
            <h2>Great design starts with curiosity</h2>
          </RevealAnimation>
        </div>
        <div className="col-span-12 space-y-6 text-center lg:col-span-7 lg:pt-14 lg:text-left">
          {philosophy.map((text, index) => (
            <RevealAnimation key={index} delay={0.3 + index * 0.1}>
              <p className="text-tagline-1 mx-auto lg:mx-0">{text}</p>
            </RevealAnimation>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export const AboutValues = () => (
  <section className="py-16 md:py-20 xl:py-28">
    <div className="main-container">
      <div className="mb-12 text-center md:mb-16">
        <RevealAnimation delay={0.1}>
          <div className="mb-5 flex items-center justify-center">
            <Badge text="Our Values" />
          </div>
        </RevealAnimation>
        <RevealAnimation delay={0.2}>
          <h2 className="mx-auto max-w-[760px]">What guides our work</h2>
        </RevealAnimation>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6">
        {values.map((value, index) => (
          <RevealAnimation key={value.title} delay={0.2 + index * 0.08}>
            <article
              className={`${cardClass} ${index < 3 ? 'lg:col-span-2' : 'lg:col-span-3'} ${
                index === 4 ? 'sm:col-span-2 lg:col-span-3' : ''
              }`}
            >
              <h3 className="text-heading-6 md:text-heading-5 mb-3 text-secondary">
                {value.title}
              </h3>
              <p className="text-tagline-1">{value.text}</p>
            </article>
          </RevealAnimation>
        ))}
      </div>
    </div>
  </section>
);

export const AboutClients = () => (
  <section className="py-16 md:py-20 xl:py-28">
    <div className="main-container">
      <RevealAnimation delay={0.1}>
        <div className="rounded-3xl border border-stroke-1 bg-background-2 px-6 py-12 md:px-12 md:py-16">
          <div className="mb-10 text-center md:mb-14">
            <div className="mb-5 flex justify-center">
              <Badge text="Our Clients" />
            </div>
            <h2 className="mx-auto max-w-[760px]">Brands we&apos;ve worked with</h2>
          </div>
          <ul className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
            {marqueeLogos.map((logo) => (
              <li key={logo.alt} className="flex h-20 items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                  src={logo.src}
                  alt={logo.alt}
                  loading="lazy"
                  style={{ height: Math.round(logo.height * 1.1) }}
                  className="w-auto max-w-full object-contain brightness-0 invert opacity-70 transition-opacity duration-300 hover:opacity-100"
                />
              </li>
            ))}
          </ul>
        </div>
      </RevealAnimation>
    </div>
  </section>
);
