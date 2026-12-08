import appleIcon from '@/public/images/icons/apple.svg';
import facebookIcon from '@/public/images/icons/facebook-v2.svg';
import googleIcon from '@/public/images/icons/google.svg';
import microsoftIcon from '@/public/images/icons/microsoft.svg';
import Image from 'next/image';

const socialProviders = [
  { name: 'Google', label: 'Continue with Google', icon: googleIcon },
  { name: 'facebook', label: 'Continue with facebook', icon: facebookIcon },
  { name: 'apple', label: 'Continue with apple', icon: appleIcon },
  { name: 'microsoft', label: 'Continue with microsoft', icon: microsoftIcon },
];

const AuthSocialButtons = () => {
  return (
    <div className="space-y-4">
      {socialProviders.map((provider) => (
        <button
          key={provider.name}
          type="button"
          className="group flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-stroke-3 px-8 py-3 transition-colors duration-500 ease-in-out hover:bg-primary-500"
        >
          <span className="block size-6">
            <Image src={provider.icon} alt={provider.name} className="size-full" />
          </span>
          <span className="text-tagline-2 font-medium text-secondary transition-colors duration-500 ease-in-out group-hover:text-accent">
            {provider.label}
          </span>
        </button>
      ))}
    </div>
  );
};

export default AuthSocialButtons;
