import RevealAnimation from '@/components/animation/reveal-animation';
import { CheckCircleIcon } from '@/components/shared/icons';
import Badge from '@/components/shared/ui/badge/badge';
import ButtonPrimary from '@/components/shared/ui/button/button-primary';
import ButtonSecondary from '@/components/shared/ui/button/button-secondary';
import { includedFeatures, pricingPlans } from '@/data/pricing';
import img496 from '@/public/images/ns-img-496.png';
import { cn } from '@/utils/cn';
import Image from 'next/image';
import Link from 'next/link';

const Pricing = () => {
  return (
    <section className="pt-32 pb-16 sm:pt-36 md:pt-42 md:pb-20 lg:pb-[95px] xl:pt-[180px] xl:pb-[100px]">
      <RevealAnimation delay={0.1}>
        <div className="bg-background-2 mx-auto w-full max-w-[1440px] space-y-[70px] rounded-2xl px-5 py-[100px] md:px-6 lg:px-10 xl:px-16">
          <div className="mx-auto max-w-2xl space-y-3 text-center">
            <RevealAnimation delay={0.2}>
              <div className="flex items-center justify-center">
                <Badge text="Agency packages" />
              </div>
            </RevealAnimation>
            <RevealAnimation delay={0.3}>
              <h2>Flexible retainers and project scopes for every stage of growth.</h2>
            </RevealAnimation>
          </div>
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 md:col-span-6 xl:col-span-3">
              <RevealAnimation delay={0.4}>
                <div>
                  <div className="md:h-[195px] md:w-[290px]" />
                  <div className="space-y-2.5">
                    <h3 className="text-heading-6">What&apos;s included</h3>
                    <ul>
                      {includedFeatures.map((feature, index) => (
                        <li
                          key={feature}
                          className={cn(
                            'text-tagline-1 text-secondary/60 py-4 pr-6 font-normal',
                            index !== includedFeatures.length - 1 && 'border-b-stroke-4 border-b'
                          )}
                        >
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </RevealAnimation>
            </div>

            {pricingPlans.map((plan) => (
              <div key={plan.name} className="col-span-12 md:col-span-6 xl:col-span-3">
                <RevealAnimation delay={plan.delay}>
                  <div>
                    <div
                      className={cn(
                        'space-y-8 rounded-[20px] px-6 py-8',
                        plan.featured ? 'bg-secondary relative overflow-hidden' : 'bg-background-3'
                      )}
                    >
                      {plan.featured && (
                        <div className="absolute -top-28 -right-20 z-0 h-full w-full">
                          <Image src={img496} alt="pricing bg" />
                        </div>
                      )}
                      <div className={cn(plan.featured && 'relative z-10')}>
                        <p
                          className={cn(
                            'text-tagline-1 mb-3 font-medium',
                            plan.featured && 'text-accent/60'
                          )}
                        >
                          {plan.name}
                        </p>
                        <h3
                          className={cn(
                            'text-heading-5 font-normal',
                            plan.featured && 'text-accent'
                          )}
                        >
                          {plan.price}
                        </h3>
                        <p className={cn(plan.featured && 'text-accent/60')}>{plan.description}</p>
                      </div>
                      <div className={cn(plan.featured && 'relative z-10')}>
                        <Link href="/contact" className="flex">
                          {plan.featured ? (
                            <ButtonSecondary text={plan.buttonText} className="w-full" />
                          ) : (
                            <ButtonPrimary text={plan.buttonText} className="w-full" />
                          )}
                        </Link>
                      </div>
                    </div>
                    <div className="bg-background-1 rounded-[20px]">
                      <ul>
                        <li className="border-b-stroke-4 h-14 border-b px-6 py-4 text-center">
                          <p className="text-secondary/60 font-medium">{plan.pageLabel}</p>
                        </li>
                        {plan.features.map((included, index) => (
                          <li
                            key={index}
                            className={cn(
                              'flex h-14 items-center justify-center px-6 py-4 text-center',
                              index !== plan.features.length - 1 && 'border-b-stroke-4 border-b'
                            )}
                          >
                            {included && <CheckCircleIcon className="shrink-0" />}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </RevealAnimation>
              </div>
            ))}
          </div>
        </div>
      </RevealAnimation>
    </section>
  );
};

export default Pricing;
