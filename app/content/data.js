// Серверні хелпери: віддають сторінкам лише потрібну частину текстів, щоб не тягнути весь блог у браузер.
import CONTENT from './services.json';
import BLOG from './blog.json';
import { SERVICES } from '../client';

export const card = ({ body, faq, ...p }) => p; // пост без тексту — для списків
export const blogCards = () => BLOG.map(card);
export const post = (slug) => BLOG.find((p) => p.slug === slug);
export const morePosts = (slug) => { const i = BLOG.findIndex((p) => p.slug === slug); return [1, 2, 3].map((k) => card(BLOG[(i + k) % BLOG.length])); };
export const serviceContent = (slug) => CONTENT.find((c) => c.slug === SERVICES.find((s) => s.slug === slug)?.key);
export const subsOf = (slug) => serviceContent(slug)?.subs || [];
export const relatedPosts = (slug) => {
  const s = SERVICES.find((x) => x.slug === slug);
  const key = s.short.toLowerCase().slice(0, 5);
  return BLOG.filter((p) => p.title.toLowerCase().includes(key)).slice(0, 3).map(card);
};
export const blogTotal = BLOG.length;
