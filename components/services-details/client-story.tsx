import RevealAnimation from '@/components/animation/reveal-animation';
import Image from 'next/image';
import type { Ref } from 'react';

interface ClientStoryProps {
  quote?: string;
  name?: string;
  role?: string;
  avatar?: string;
  ref?: Ref<HTMLDivElement>;
}

const ClientStory = ({ quote, name, role, avatar, ref }: ClientStoryProps) => {
  if (!quote) return null;

  return (
    <div ref={ref} className="mt-[70px] space-y-14" id="client-stories">
      <div className="space-y-3">
        <RevealAnimation delay={0.1}>
          <h4 className="text-heading-2">What our clients say</h4>
        </RevealAnimation>
        <RevealAnimation delay={0.2}>
          <p className="text-tagline-1">Real outcomes from the teams we partner with.</p>
        </RevealAnimation>
      </div>
      <RevealAnimation asChild={false} delay={0.1}>
        <div className="bg-secondary space-y-6 rounded-[20px] p-8">
          <figure className="size-16 overflow-hidden rounded-full bg-linear-[180deg,#ffffff_0%,#83e7ee_100%]">
            {avatar && (
              <Image
                src={avatar}
                alt={name ?? 'client avatar'}
                width={64}
                height={64}
                className="size-full object-cover"
              />
            )}
          </figure>
          <blockquote>
            <p className="text-white">&ldquo;{quote}&rdquo;</p>
          </blockquote>
          <div>
            <p className="text-lg font-medium text-white">{name}</p>
            <p className="text-tagline-2 text-accent/60 font-normal">{role}</p>
          </div>
        </div>
      </RevealAnimation>
    </div>
  );
};

export default ClientStory;
