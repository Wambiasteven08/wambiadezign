import RevealAnimation from '@/components/animation/reveal-animation';
import TextReveal from '@/components/animation/text-reveal';
import TestimonialCards from '@/components/home/testimonial-cards';
import Badge from '@/components/shared/ui/badge/badge';
import ButtonWhite from '@/components/shared/ui/button/button-white';
import { testimonialColumns } from '@/data/testimonials';
import Link from 'next/link';

const Testimonial = () => {
  return (
    <section className="py-18 md:py-28 xl:py-39">
      <div className="main-container">
        <div className="space-y-8 md:space-y-18">
          <div className="space-y-7 md:space-y-14">
            <div className="space-y-5 text-center">
              <RevealAnimation delay={0.1}>
                <div className="flex items-center justify-center">
                  <Badge text="TRUSTED CLIENT" />
                </div>
              </RevealAnimation>
              <div className="space-y-3">
                <TextReveal delay={0.2}>
                  <h2>Latest creations and projects</h2>
                </TextReveal>
                <TextReveal delay={0.3}>
                  <p className="mx-auto max-w-[600px]">
                    Frequently asked questions ordered by popularity. Remember that if the visitor
                    has not committed to the call to action
                  </p>
                </TextReveal>
              </div>
            </div>

            <RevealAnimation delay={0.3}>
              <div className="flex shrink-0 items-center justify-center">
                <Link href="/testimonials" className="w-auto max-w-full md:w-auto">
                  <ButtonWhite text="View All Testimonials" className="w-full" />
                </Link>
              </div>
            </RevealAnimation>
          </div>

          <TestimonialCards columns={testimonialColumns} />
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
