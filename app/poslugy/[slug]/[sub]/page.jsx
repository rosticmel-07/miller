import { notFound } from 'next/navigation';
import { SERVICES } from '../../../client';
import { subsOf } from '../../../content/data';
import { SubView } from '../../../Pages';


export function generateStaticParams() {
  return SERVICES.flatMap((s) => subsOf(s.slug).map((x) => ({ slug: s.slug, sub: x.slug })));
}
export async function generateMetadata({ params }) {
  const { slug, sub } = await params;
  const x = subsOf(slug).find((y) => y.slug === sub);
  return { title: x ? `${x.title} — Dr.Miller` : 'Dr.Miller', description: x?.desc };
}
export default async function Page({ params }) {
  const { slug, sub } = await params;
  if (!subsOf(slug).some((x) => x.slug === sub)) notFound();
  const subs = subsOf(slug);
  const i = subs.findIndex((x) => x.slug === sub);
  const n = subs[(i + 1) % subs.length];
  return <SubView slug={slug} x={subs[i]} next={{ slug: n.slug, title: n.title }} count={subs.length} />;
}
