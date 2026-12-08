import Contact from '@/components/team-details/contact';
import Details from '@/components/team-details/details';
import Cta from '@/components/shared/cta';
import type { TeamDetail } from '@/interface';
import { generateMetadata as buildMeta } from '@/utils/generateMetaData';
import getMarkDownContent from '@/utils/getMarkDownContent';
import getMarkDownData from '@/utils/getMarkDownData';
import type { Metadata } from 'next';

export async function generateStaticParams() {
  const members = getMarkDownData<TeamDetail>('data/team', false, 'order');
  return members.map((member) => ({ slug: member.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const slug = (await params).slug;
  const doc = getMarkDownContent('data/team/', slug);
  const data = doc.data as Partial<TeamDetail>;
  const title = data.name ? `${data.name} - Team || Wambia Dezign` : 'Team Details || Wambia Dezign';

  return buildMeta(title, data.bio);
}

const TeamDetailsPage = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const slug = (await params).slug;
  const doc = getMarkDownContent('data/team/', slug);
  const data = doc.data as Partial<TeamDetail>;

  return (
    <div className="bg-background-13">
      <Details data={data} content={doc.content} />
      <Contact />
      <Cta />
    </div>
  );
};

export default TeamDetailsPage;
