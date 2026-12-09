import About from '@/components/home/about';
import CircularCard from '@/components/home/circular-card';
import FunFacts from '@/components/home/fun-facts';
import Hero from '@/components/home/hero';
import Process from '@/components/home/process';
import Projects from '@/components/home/projects';
import Services from '@/components/home/services';
import Testimonial from '@/components/home/testimonial';
import TrustedByClients from '@/components/home/trusted-by-clients';
import Cta from '@/components/shared/cta';
import { generateMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

export const metadata: Metadata = generateMetadata(
  'Wambia Dezign || It\'s a Creative Journey',
  'Wambia Dezign is an independent creative and digital studio in Nairobi. We bring ideas to life through thoughtful design, creative thinking and digital experiences.'
);

const HomePage = () => {
  return (
    <div>
      <Hero />
      <CircularCard />
      <About />
      <Services />
      <Process />
      <Projects />
      <TrustedByClients />
      <FunFacts />
      <Testimonial />
      <Cta />
    </div>
  );
};

export default HomePage;
