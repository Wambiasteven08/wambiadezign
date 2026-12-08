import Content from '@/components/services-details/content';
import Cta from '@/components/shared/cta';
import type { ServiceDetail } from '@/interface';
import { generateMetadata as buildMeta } from '@/utils/generateMetaData';
import getMarkDownContent from '@/utils/getMarkDownContent';
import getMarkDownData from '@/utils/getMarkDownData';
import type { Metadata } from 'next';

export async function generateStaticParams() {
  const services = getMarkDownData<ServiceDetail>('data/services', false, 'order');
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const slug = (await params).slug;
  const doc = getMarkDownContent('data/services/', slug);
  const data = doc.data as Partial<ServiceDetail>;
  const title = data.title ? `${data.title} - Services || Wambia Dezign` : 'Service Details || Wambia Dezign';

  return buildMeta(title, data.description);
}

const ServiceDetailsPage = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const slug = (await params).slug;
  const doc = getMarkDownContent('data/services/', slug);
  const data = doc.data as Partial<ServiceDetail>;

  return (
    <div className="bg-background-13">
      <Content data={data} content={doc.content} />
      <Cta />
    </div>
  );
};

export default ServiceDetailsPage;
