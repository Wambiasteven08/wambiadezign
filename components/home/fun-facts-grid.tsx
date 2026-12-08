import RevealAnimation from '@/components/animation/reveal-animation';
import FunFactCard from '@/components/home/fun-fact-card';
import ns27 from '@/public/images/ns-img-27.png';
import ns900 from '@/public/images/ns-img-900.jpg';

const FunFactsGrid = () => {
  return (
    <div className="grid grid-cols-12 gap-4 xl:items-end">
      <RevealAnimation delay={0.1}>
        <FunFactCard
          value={120}
          suffix="+"
          label="Projects Successfully Delivered"
          className="border-stroke-3 col-span-12 h-[186px] border bg-surface md:col-span-6 xl:col-span-3"
        />
      </RevealAnimation>
      <RevealAnimation delay={0.2}>
        <FunFactCard
          value={95}
          suffix="%"
          label="Client Satisfaction Rate"
          accent
          media={ns900}
          className="relative col-span-12 h-[452px] md:col-span-6 xl:col-span-3"
        />
      </RevealAnimation>
      <RevealAnimation delay={0.3}>
        <FunFactCard
          value={50}
          suffix="+"
          label="Global Brands Served"
          className="border-stroke-3 col-span-12 h-[251px] border bg-surface md:col-span-6 xl:col-span-3"
        />
      </RevealAnimation>
      <RevealAnimation delay={0.4}>
        <FunFactCard
          value={3}
          suffix="+ Years"
          label="Industry Experience"
          media={ns27}
          className="relative col-span-12 h-[373px] bg-surface md:col-span-6 xl:col-span-3"
        />
      </RevealAnimation>
    </div>
  );
};

export default FunFactsGrid;
