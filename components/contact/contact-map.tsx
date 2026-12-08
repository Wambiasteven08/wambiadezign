import RevealAnimation from '@/components/animation/reveal-animation';

const ContactMap = () => {
  return (
    <section
      className="pb-[100px] md:pt-[80px] md:pb-[150px] lg:pt-[100px] lg:pb-[200px]"
      aria-label="Location Map"
    >
      <div className="main-container">
        <RevealAnimation delay={0.1} asChild={false} className="rounded-[20px] bg-surface p-2.5">
          <div className="min-h-[300px] w-full overflow-hidden rounded-2xl lg:min-h-[566px]">
            <iframe
              title="Wambia Dezign studio location"
              src="https://www.google.com/maps?q=Titan+Complex,+Chaka+Road,+Nairobi&output=embed"
              className="h-full min-h-[300px] w-full border-0 lg:min-h-[566px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
};

export default ContactMap;
