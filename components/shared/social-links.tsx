import {
  SocialBehanceIcon,
  SocialDribbbleIcon,
  SocialFacebookIcon,
  SocialInstagramIcon,
  SocialLinkedinIcon,
  SocialYoutubeIcon,
} from '@/components/shared/icons';

const SocialLinks = () => {
  return (
    <div className="flex items-center justify-center gap-3 transition-all duration-[400ms] ease-team-ease-1 lg:scale-75 lg:opacity-0 lg:group-hover:scale-100 lg:group-hover:opacity-100">
      <a
        href="https://www.facebook.com"
        target="_blank"
        rel="noopener noreferrer"
        className="group/social-link"
      >
        <span className="sr-only">Facebook profile</span>
        <span>
          <SocialFacebookIcon className="text-secondary/40 group-hover/social-link:text-secondary transition-colors duration-300 ease-team-ease-1" />
        </span>
      </a>
      <div className="h-[22px] w-px bg-stroke-1" />
      <a
        href="https://www.instagram.com"
        target="_blank"
        rel="noopener noreferrer"
        className="group/social-link"
      >
        <span className="sr-only">Instagram profile</span>
        <span>
          <SocialInstagramIcon className="text-secondary/40 group-hover/social-link:text-secondary transition-colors duration-300 ease-team-ease-1" />
        </span>
      </a>
      <div className="h-[22px] w-px bg-stroke-1" />
      <a
        href="https://www.youtube.com"
        target="_blank"
        rel="noopener noreferrer"
        className="group/social-link"
      >
        <span className="sr-only">Youtube profile</span>
        <span>
          <SocialYoutubeIcon className="text-secondary/40 group-hover/social-link:text-secondary transition-colors duration-300 ease-team-ease-1" />
        </span>
      </a>
      <div className="h-[22px] w-px bg-stroke-1" />
      <a
        href="https://www.linkedin.com"
        target="_blank"
        rel="noopener noreferrer"
        className="group/social-link"
      >
        <span className="sr-only">Linkedin profile</span>
        <span>
          <SocialLinkedinIcon className="text-secondary/40 group-hover/social-link:text-secondary transition-colors duration-300 ease-team-ease-1" />
        </span>
      </a>
      <div className="h-[22px] w-px bg-stroke-1" />
      <a
        href="https://www.dribbble.com"
        target="_blank"
        rel="noopener noreferrer"
        className="group/social-link"
      >
        <span className="sr-only">Dribbble profile</span>
        <span>
          <SocialDribbbleIcon className="text-secondary/40 group-hover/social-link:text-secondary transition-colors duration-300 ease-team-ease-1" />
        </span>
      </a>
      <div className="h-[22px] w-px bg-stroke-1" />
      <a
        href="https://www.behance.net"
        target="_blank"
        rel="noopener noreferrer"
        className="group/social-link"
      >
        <span className="sr-only">Behance profile</span>
        <span>
          <SocialBehanceIcon className="text-secondary/40 group-hover/social-link:text-secondary transition-colors duration-300 ease-team-ease-1" />
        </span>
      </a>
    </div>
  );
};

export default SocialLinks;
