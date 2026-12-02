import { BlogView } from '../Pages';
import { blogCards } from '../content/data';

export const metadata = { title: 'Блог Dr.Miller — про зуби простою мовою' };

export default function Page() {
  return <BlogView posts={blogCards()} />;
}
