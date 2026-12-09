import Reviews from '@/components/features/reviews';
import Cta from '@/components/shared/cta';
import { generateMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

// Testimonials page: reachable at /testimonials but intentionally not linked in any menu.
export const metadata: Metadata = generateMetadata(
  'Testimonials || Wambia Dezign',
  'What clients say about working with Wambia Dezign, an independent creative and digital studio in Nairobi.'
);

const TestimonialsPage = () => {
  return (
    <div className="pt-24 md:pt-32">
      <Reviews />
      <Cta
        badge="Let's talk"
        title="Let's start a creative journey."
        description="Have an idea, a challenge or something you've been meaning to bring to life? We'd love to hear about it."
        buttonText="Start a project"
      />
    </div>
  );
};

export default TestimonialsPage;
