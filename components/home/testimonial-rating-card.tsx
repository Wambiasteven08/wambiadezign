import avatar7 from '@/public/images/ns-avatar-7.jpg';
import avatar8 from '@/public/images/ns-avatar-8.jpg';
import avatar9 from '@/public/images/ns-avatar-9.jpg';
import { StarIcon } from '@/components/shared/icons';
import Image from 'next/image';

const TestimonialRatingCard = () => {
  return (
    <div className="flex h-[450px] w-full flex-col items-start justify-between rounded-xl bg-surface p-5 will-change-transform">
      <div className="flex w-full flex-col items-start gap-2.5 rounded-md bg-background-3 p-4">
        <div className="flex w-full items-center justify-between gap-3">
          <div className="isolate flex min-w-0 items-center">
            <div className="z-[4] -mr-5 flex size-14 shrink-0 items-center justify-center rounded-lg bg-accent p-1">
              <p className="text-tagline-3 text-secondary">+243</p>
            </div>
            <div className="z-[3] -mr-5 flex h-[52px] shrink-0 items-center justify-center rounded-lg bg-background-4 p-1">
              <Image src={avatar7} alt="Client avatar" className="size-11 rounded object-cover" />
            </div>
            <div className="z-[2] -mr-5 flex size-[46px] shrink-0 items-center justify-center rounded-lg bg-background-4 p-1">
              <Image
                src={avatar8}
                alt="Client avatar"
                className="size-[38px] rounded object-cover"
              />
            </div>
            <div className="z-[1] flex size-10 shrink-0 items-center justify-center rounded-lg bg-background-4 p-1">
              <Image src={avatar9} alt="Client avatar" className="size-8 rounded object-cover" />
            </div>
          </div>
          <div className="flex shrink-0 flex-col items-start gap-1">
            <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
              <StarIcon className="size-4 fill-secondary" />
              <StarIcon className="size-4 fill-secondary" />
              <StarIcon className="size-4 fill-secondary" />
              <StarIcon className="size-4 fill-secondary" />
              <StarIcon className="size-4 fill-secondary" />
            </div>
            <p className="text-tagline-2 text-secondary/60">Happy by 20k+ clients</p>
          </div>
        </div>
        <div className="flex flex-col items-start">
          <p className="text-secondary">
            <span className="text-heading-4 font-normal">4.8</span>
            <span className="text-tagline-2 text-background-14/60">/5</span>
          </p>
          <p className="text-tagline-2 text-secondary/60">Real Rating</p>
        </div>
      </div>
      <div className="w-full space-y-4">
        <p className="text-tagline-1 text-background-14/60">
          The photos were sharp, clean, and made our website look premium. They truly captured the
          essence of our brand.
        </p>
        <p className="text-tagline-1 text-background-14/60">
          The photos were sharp, clean, and made our website look premium. They truly captured the
          essence of our brand.
        </p>
      </div>
    </div>
  );
};

export default TestimonialRatingCard;
