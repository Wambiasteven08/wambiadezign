import Accordion from '@/components/animation/accordion/accordion';
import AccordionAction from '@/components/animation/accordion/accordion-action';
import AccordionContent from '@/components/animation/accordion/accordion-content';
import AccordionIcon from '@/components/animation/accordion/accordion-icon';
import AccordionItem from '@/components/animation/accordion/accordion-item';
import AccordionTitle from '@/components/animation/accordion/accordion-title';
import RevealAnimation from '@/components/animation/reveal-animation';
import TextReveal from '@/components/animation/text-reveal';
import Badge from '@/components/shared/ui/badge/badge';
import ButtonWhite from '@/components/shared/ui/button/button-white';
import { faqs } from '@/data/faqs';
import Link from 'next/link';

const Faq = () => {
  return (
    <section className="py-18 md:py-28 xl:py-39">
      <div className="main-container">
        <div className="grid grid-cols-12 items-start gap-y-10 lg:gap-x-10 xl:gap-x-18">
          <div className="col-span-12 lg:col-span-6">
            <div className="space-y-8">
              <div className="space-y-5 text-left">
                <RevealAnimation delay={0.1}>
                  <div className="flex items-center justify-center lg:items-start lg:justify-start">
                    <Badge text="FAQ" />
                  </div>
                </RevealAnimation>
                <div className="space-y-3 text-center lg:text-left">
                  <TextReveal delay={0.2}>
                    <h2>Clarity before you start</h2>
                  </TextReveal>
                  <TextReveal delay={0.3}>
                    <p className="max-w-[600px] max-lg:mx-auto">
                      Explore key details about our services, process, and approach— so you know
                      exactly what to expect.
                    </p>
                  </TextReveal>
                </div>
              </div>

              <RevealAnimation delay={0.3}>
                <div className="flex shrink-0 items-center justify-center lg:items-start lg:justify-start">
                  <Link href="/faq" className="w-auto max-w-full md:w-auto">
                    <ButtonWhite text="Explore FAQ" className="w-full" />
                  </Link>
                </div>
              </RevealAnimation>
            </div>
          </div>

          <RevealAnimation delay={0.3}>
            <div className="col-span-12 lg:col-span-6">
              <Accordion>
                {faqs.map((item, index) => (
                  <AccordionItem key={item.question} index={index}>
                    <AccordionTitle>
                      <AccordionAction>
                        {item.question}
                        <AccordionIcon />
                      </AccordionAction>
                    </AccordionTitle>
                    <AccordionContent>{item.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </RevealAnimation>
        </div>
      </div>
    </section>
  );
};

export default Faq;
