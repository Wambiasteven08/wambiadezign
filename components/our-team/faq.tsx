import Accordion from '@/components/animation/accordion/accordion';
import AccordionAction from '@/components/animation/accordion/accordion-action';
import AccordionContent from '@/components/animation/accordion/accordion-content';
import AccordionIcon from '@/components/animation/accordion/accordion-icon';
import AccordionItem from '@/components/animation/accordion/accordion-item';
import AccordionTitle from '@/components/animation/accordion/accordion-title';
import RevealAnimation from '@/components/animation/reveal-animation';
import Badge from '@/components/shared/ui/badge/badge';
import { teamFaqs } from '@/data/team-faqs';
import img52 from '@/public/images/ns-img-52.png';
import Image from 'next/image';

const Faq = () => {
  return (
    <section
      className="overflow-hidden bg-surface py-[50px] md:py-[70px] lg:py-[85px] xl:py-[100px]"
      aria-label="Frequently Asked Questions"
    >
      <div className="main-container">
        <div className="flex flex-col items-center justify-between gap-8 lg:flex-row lg:gap-0">
          <div className="flex-1 space-y-14 text-center lg:text-left">
            <div className="space-y-5">
              <RevealAnimation delay={0.1}>
                <div className="flex items-center justify-center lg:items-start lg:justify-start">
                  <Badge text="FAQ" />
                </div>
              </RevealAnimation>
              <RevealAnimation delay={0.2}>
                <h2 id="faq-heading" className="mx-auto lg:mx-0 lg:max-w-[439px]">
                  Common questions about working with us
                </h2>
              </RevealAnimation>
            </div>

            <RevealAnimation delay={0.3}>
              <div className="mx-auto w-full max-w-[576px] lg:mx-0" role="region">
                <Accordion>
                  {teamFaqs.map((item, index) => (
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

          <RevealAnimation
            delay={0.3}
            asChild={false}
            className="relative w-full max-w-[684px] flex-1 overflow-hidden"
          >
            <figure>
              <Image
                className="size-full object-cover"
                src={img52}
                alt="Digital agency team collaboration illustration"
              />
            </figure>
          </RevealAnimation>
        </div>
      </div>
    </section>
  );
};

export default Faq;
