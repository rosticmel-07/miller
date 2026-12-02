import { notFound } from 'next/navigation';
import BLOG from '../../content/blog.json';
import { PostView } from '../../Pages';
import { post, morePosts } from '../../content/data';

export function generateStaticParams() {
  return BLOG.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = BLOG.find((x) => x.slug === slug);
  return { title: p ? `${p.title} — блог Dr.Miller` : 'Dr.Miller', description: p?.desc };
}
export default async function Page({ params }) {
  const { slug } = await params;
  if (!BLOG.some((p) => p.slug === slug)) notFound();
  return <PostView p={post(slug)} more={morePosts(slug)} />;
}
