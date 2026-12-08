import CircularText from '@/components/animation/circular-text/circular-text';
import CircularTextContent from '@/components/animation/circular-text/circular-text-content';
import CircularTextIcon from '@/components/animation/circular-text/circular-text-icon';
import CircularTextRing from '@/components/animation/circular-text/circular-text-ring';
import RevealAnimation from '@/components/animation/reveal-animation';
import faviconIcon from '@/public/favicon.svg';
import Image from 'next/image';

const CircularCard = () => {
  return (
    <RevealAnimation delay={0.1}>
      <section className="pb-14">
        <div className="flex items-center justify-center">
          <CircularText duration={20} radius={64} aria-label="Discover other project on Wambia Dezign">
            <CircularTextRing>
              <CircularTextContent>DISCOVER OTHER PROJECT ON NEXSAS -</CircularTextContent>
            </CircularTextRing>
            <CircularTextIcon>
              <figure className="size-14 overflow-hidden">
                <Image src={faviconIcon} alt="logo-icons" className="size-full object-cover" />
              </figure>
            </CircularTextIcon>
          </CircularText>
        </div>
      </section>
    </RevealAnimation>
  );
};

export default CircularCard;
