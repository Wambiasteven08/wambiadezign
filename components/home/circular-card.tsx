import CircularText from '@/components/animation/circular-text/circular-text';
import CircularTextContent from '@/components/animation/circular-text/circular-text-content';
import CircularTextIcon from '@/components/animation/circular-text/circular-text-icon';
import CircularTextRing from '@/components/animation/circular-text/circular-text-ring';
import RevealAnimation from '@/components/animation/reveal-animation';
import wambiaIcon from '@/public/images/logo/wambia-icon.svg';
import Image from 'next/image';

const CircularCard = () => {
  return (
    <RevealAnimation delay={0.1}>
      <section className="pb-14">
        <div className="flex items-center justify-center">
          <CircularText duration={20} radius={64} aria-label="Discover our work at Wambia Dezign">
            <CircularTextRing>
              <CircularTextContent>
                {'DISCOVER OUR WORK · WAMBIA DEZIGN · '.replace(/ /g, '\u00A0')}
              </CircularTextContent>
            </CircularTextRing>
            <CircularTextIcon>
              <figure className="size-12">
                <Image src={wambiaIcon} alt="Wambia Dezign" className="size-full object-contain" />
              </figure>
            </CircularTextIcon>
          </CircularText>
        </div>
      </section>
    </RevealAnimation>
  );
};

export default CircularCard;
