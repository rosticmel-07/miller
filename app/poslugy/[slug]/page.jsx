import { notFound } from 'next/navigation';
import { SERVICES } from '../../client';
import { ServiceView } from '../../Pages';
import { serviceContent, relatedPosts } from '../../content/data';

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  return { title: s ? `${s.title} у Вінниці — Dr.Miller` : 'Dr.Miller' };
}
export default async function Page({ params }) {
  const { slug } = await params;
  if (!SERVICES.some((s) => s.slug === slug)) notFound();
  const { subs, ...c } = serviceContent(slug);
  return <ServiceView slug={slug} c={{ ...c, subs: subs.map(({ body, faq, ...x }) => ({ ...x, teaser: (body.find((b) => b.t === 'p')?.x || '').slice(0, 110) })) }} posts={relatedPosts(slug)} />;
}
