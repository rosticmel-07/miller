import HomeView from './HomeView';
import { blogCards, blogTotal } from './content/data';

export default function Page() {
  return <HomeView posts={blogCards().slice(0, 6)} total={blogTotal} />;
}
