import RevealAnimation from '@/components/animation/reveal-animation';
import { processSteps } from '@/data/process-steps';
import { cn } from '@/utils/cn';

const ProcessSteps = () => {
  return (
    <section className="pt-32 pb-[100px] sm:pt-36 md:pt-42 xl:pt-[180px]">
      <div className="main-container">
        <div className="mb-[72px] space-y-3 text-center">
          <RevealAnimation delay={0.3}>
            <h2 className="mx-auto max-w-[552px]">From discovery to launch in five clear phases</h2>
          </RevealAnimation>
          <RevealAnimation delay={0.4}>
            <p className="mx-auto max-w-[692px]">
              Every Wambia Dezign engagement follows a proven path — aligned goals, thoughtful design,
              quality build, and a confident launch. We keep you informed and involved at every
              stage.
            </p>
          </RevealAnimation>
        </div>
        <div className="grid grid-cols-12 gap-y-5 md:gap-8">
          {processSteps.map((step, index) => (
            <RevealAnimation
              key={step.step}
              delay={0.3 + index * 0.1}
              className={cn(
                'col-span-12 md:col-span-6 lg:col-span-4',
                step.colStart && 'lg:col-start-3'
              )}
            >
              <div className="bg-background-1 flex h-full flex-col space-y-8 rounded-[20px] p-5 sm:p-8">
                <div className="flex items-center justify-between">
                  <p className="text-tagline-2 text-secondary">{step.step}</p>
                  <span className={`${step.icon} text-secondary text-[52px]`} />
                </div>
                <div className="flex-1 space-y-4">
                  <h3 className="text-heading-6 sm:text-heading-5 font-normal">{step.title}</h3>
                  <p>{step.description}</p>
                  <ul className="text-tagline-1 text-secondary/60 list-inside list-disc space-y-2 font-normal">
                    {step.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </RevealAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSteps;
