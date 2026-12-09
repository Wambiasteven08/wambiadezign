import RevealAnimation from '@/components/animation/reveal-animation';
import TextReveal from '@/components/animation/text-reveal';
import Badge from '@/components/shared/ui/badge/badge';
import ButtonPrimary from '@/components/shared/ui/button/button-primary';
import Link from 'next/link';

interface CtaProps {
  badge?: string;
  title?: string;
  description?: string;
  buttonText?: string;
}

const Cta = ({
  badge = 'CTA',
  title = 'Ready to build something that grows with your brand?',
  description = 'Tell us about your goals—we\'ll map the design, development, and marketing path that gets you from vision to measurable results.',
  buttonText = 'Contact Us',
}: CtaProps) => {
  return (
    <section className="py-18 lg:py-28">
      <div className="main-container">
        <div className="space-y-8">
          <div className="space-y-5">
            <RevealAnimation>
              <div className="flex items-center justify-center">
                <Badge text={badge} />
              </div>
            </RevealAnimation>
            <div className="space-y-3 text-center">
              <TextReveal delay={0.2}>
                <h2 className="mx-auto max-w-[700px]">{title}</h2>
              </TextReveal>
              <TextReveal delay={0.3}>
                <p className="mx-auto max-w-[600px]">{description}</p>
              </TextReveal>
            </div>
          </div>

          <RevealAnimation delay={0.4}>
            <div className="flex items-center justify-center">
              <Link href="/contact" className="w-auto max-w-full md:w-auto">
                <ButtonPrimary text={buttonText} className="w-full" />
              </Link>
            </div>
          </RevealAnimation>
        </div>
      </div>
    </section>
  );
};

export default Cta;
