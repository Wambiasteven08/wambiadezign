import RevealAnimation from '@/components/animation/reveal-animation';
import Badge from '@/components/shared/ui/badge/badge';

const facts = [
  { value: '6+', label: 'Years of creativity', text: 'Turning ideas into visual experiences.' },
  { value: '06', label: 'Creative disciplines', text: 'Different ways to bring ideas to life.' },
  { value: '∞', label: 'Ideas to explore', text: 'Always curious. Always creating.' },
  { value: '01', label: 'Creative journey', text: 'One philosophy. Endless possibilities.' },
];

const FunFacts = () => {
  return (
    <section className="py-18 md:py-28 xl:py-39" aria-labelledby="fun-facts-heading">
      <div className="main-container">
        <div className="space-y-12 md:space-y-16">
          <RevealAnimation delay={0.1}>
            <div className="flex items-center justify-center">
              <Badge text="A FEW THINGS ABOUT US" />
            </div>
          </RevealAnimation>
          <h2 id="fun-facts-heading" className="sr-only">
            A few things about us
          </h2>

          <ul className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((fact, index) => (
              <RevealAnimation key={fact.label} delay={0.2 + index * 0.1}>
                <li className="border-stroke-1 border-t pt-8 text-center sm:text-left">
                  <p
                    className="mx-auto max-w-none font-light text-secondary sm:mx-0"
                    style={{ fontSize: 'clamp(3rem, 2.2rem + 2.5vw, 4.5rem)', lineHeight: 1 }}
                    aria-label={fact.value === '∞' ? 'Infinite' : undefined}
                  >
                    {fact.value === '∞' ? (
                      <span className="inline-block origin-left scale-[1.35]">∞</span>
                    ) : (
                      fact.value
                    )}
                  </p>
                  <h3 className="text-heading-6 mt-6 text-secondary">{fact.label}</h3>
                  <p className="text-tagline-1 mx-auto mt-2 max-w-[260px] sm:mx-0">{fact.text}</p>
                </li>
              </RevealAnimation>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default FunFacts;
