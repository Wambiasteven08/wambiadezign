import SocialLinks from '@/components/shared/social-links';
import type { TeamDetail } from '@/interface';
import Image from 'next/image';
import Link from 'next/link';

interface TeamCardProps {
  member: TeamDetail;
}

const TeamCard = ({ member }: TeamCardProps) => {
  const href = `/team/${member.slug}`;

  return (
    <div className="group relative z-10 overflow-hidden rounded-[20px] bg-surface p-3">
      <figure className="mx-auto overflow-hidden lg:max-w-[408px]">
        <Image
          src={member.image}
          alt={member.name}
          width={408}
          height={512}
          className="bg-background-3 h-full w-full rounded-2xl object-cover"
        />
      </figure>
      <div className="shadow-1 ease-team-ease-1 absolute bottom-7 left-1/2 z-20 mx-auto w-[calc(100%-44px)] max-w-[384px] -translate-x-1/2 cursor-pointer space-y-3 rounded-xl bg-surface p-6 transition-all duration-[400ms] sm:bottom-5 lg:translate-y-[30%] lg:scale-[90%] lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:scale-100 lg:group-hover:opacity-100">
        <div className="text-center">
          <h3 className="text-heading-5 text-secondary font-normal">
            <Link href={href}>{member.name}</Link>
          </h3>
          <p className="text-tagline-2 text-secondary/40 font-normal">{member.role}</p>
        </div>
        <SocialLinks />
      </div>
    </div>
  );
};

export default TeamCard;
