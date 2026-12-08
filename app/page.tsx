import About from '@/components/home/about';
import CircularCard from '@/components/home/circular-card';
import Faq from '@/components/home/faq';
import FunFacts from '@/components/home/fun-facts';
import Hero from '@/components/home/hero';
import Process from '@/components/home/process';
import Projects from '@/components/home/projects';
import Services from '@/components/home/services';
import Squads from '@/components/home/squads';
import Testimonial from '@/components/home/testimonial';
import TrustedByClients from '@/components/home/trusted-by-clients';
import Cta from '@/components/shared/cta';
import { generateMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

export const metadata: Metadata = generateMetadata(
  'Digital Agency || Wambia Dezign',
  'Wambia Dezign is a digital agency that designs, builds, and grows brands through UI/UX, web development, brand strategy, and marketing that converts.'
);

const HomePage = () => {
  return (
    <div className="bg-background-13">
      <Hero />
      <CircularCard />
      <About />
      <Services />
      <Process />
      <Projects />
      <TrustedByClients />
      <Squads />
      <FunFacts />
      <Testimonial />
      <Faq />
      <Cta />
    </div>
  );
};

export default HomePage;
