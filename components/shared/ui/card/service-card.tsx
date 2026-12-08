import ButtonPrimaryV2 from '@/components/shared/ui/button/button-primary-v2';
import { cn } from '@/utils/cn';
import Link from 'next/link';

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
  href: string;
  buttonText?: string;
}

const ServiceCard = ({ icon, title, description, href, buttonText = 'Read more' }: ServiceCardProps) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-center md:items-start md:justify-start">
        <span className={cn('text-secondary text-[52px]', icon)} />
      </div>
      <div className="space-y-2 text-center md:text-left">
        <h3 className="text-heading-5">{title}</h3>
        <p>{description}</p>
      </div>
      <div className="text-center md:text-left">
        <Link href={href} className="inline-block">
          <ButtonPrimaryV2 text={buttonText} />
        </Link>
      </div>
    </div>
  );
};

export default ServiceCard;
