import Teams from '@/components/our-team/teams';
import { cn } from '@/utils/cn';

interface TeamProps {
  title?: string;
  description?: string;
  limit?: number;
  className?: string;
}

const Team = ({ title, description, limit, className }: TeamProps) => {
  return <Teams title={title} description={description} limit={limit} className={cn(className)} />;
};

export default Team;
