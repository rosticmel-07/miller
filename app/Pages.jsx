'use client';
// Внутрішні сторінки Dr.Miller. Тексти послуг і блогу — з їхнього сайту (app/content/*.json).
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Booking from './Booking';
import { Header, Footer, StickyBar, goBook } from './Chrome';
import { Cases, CaseModal, Reviews, PriceSearch, Faq, PostCard, Tech, rise, SERVICE_OF } from './Miller';
import { CLINIC, DOCTORS, REVIEWS, SERVICES, pricesFor, phoneHref } from './client';
import { DOCTOR_PAGES, GALLERY } from './team';
import CASES from './content/cases.json';
import { days, slotsFor, dayLabel, fmt } from './slots';


function useFirstFree(id) {
  const [v, setV] = useState('');
  useEffect(() => {
    for (const day of days(10)) {
      const f = slotsFor(day, id).find((s) => s.free);
      if (f) { setV(`${dayLabel(day)}, ${f.t}`); break; }
    }
  }, [id]);
  return v;
}

export function Shell({ children, sticky = 'Записатись онлайн', onBook = goBook }) {
  return (
    <>
      <Header onBook={onBook} />
      <main className="pg">{children}</main>
      <Footer onBook={onBook} />
      <StickyBar onBook={onBook} label={sticky} />
    </>
  );
}

export function PageHero({ crumbs, kicker, title, accent, lead, img, children }) {
  return (
    <section className={`pg-hero ${img ? 'pg-hero--img' : ''}`}>
      {img && <img className="pg-hero__bg" src={img} alt="" />}
      <div className="hero__grain" />
      <nav className="crumbs"><Link href="/">Головна</Link>{crumbs?.map(([h, l]) => <span key={l}> / {h ? <Link href={h}>{l}</Link> : <span>{l}</span>}</span>)}</nav>
      {kicker && <motion.span className="kicker kicker--light" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{kicker}</motion.span>}
      <h1 className="pg-hero__h1"><span className="line"><motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>{title} {accent && <em>{accent}</em>}</motion.span></span></h1>
      {lead && <motion.p className="pg-hero__lead" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>{lead}</motion.p>}
      {children}
    </section>
  );
}

function BookSection({ preset, title = ['Обери лікаря і час.', 'Без дзвінка'], lockService }) {
  return (
    <section className="booksec" id="book">
      <div className="booksec__inner">
        <motion.div className="booksec__copy" {...rise}>
          <span className="kicker kicker--light">Онлайн-запис</span>
          <h2>{title[0]} <em>{title[1]}</em></h2>
          <ul className="ticks">
            <li>Бачиш вільні години лікаря</li>
            <li>Підтвердження приходить одразу в Telegram</li>
            <li>Нагадаємо про прийом за добу й за 2 години</li>
          </ul>
        </motion.div>
        <motion.div className="booksec__widget" {...rise}><Booking preset={preset} lockService={lockService} /></motion.div>
      </div>
    </section>
  );
}

/* Текст статті/послуги: блоки h2/h3/p/li/img з їхнього сайту */
export function Article({ blocks }) {
  const out = [];
  let list = null;
  blocks.forEach((b, i) => {
    if (b.t === 'li') { if (!list) { list = []; out.push(<ul key={`u${i}`} className="art__ul">{list}</ul>); } list.push(<li key={i}>{b.x}</li>); return; }
    list = null;
    if (b.t === 'h2') out.push(<h2 key={i} id={`s${i}`}>{b.x}</h2>);
    else if (b.t === 'h3') out.push(<h3 key={i}>{b.x}</h3>);
    else if (b.t === 'img') out.push(<img key={i} src={b.x} alt={b.alt} loading="lazy" />);
    else out.push(<p key={i}>{b.x}</p>);
  });
  return <div className="art">{out}</div>;
}

function Toc({ blocks }) {
  const hs = blocks.map((b, i) => [b, i]).filter(([b]) => b.t === 'h2');
  if (hs.length < 3) return null;
  return (
    <details className="toc" open>
      <summary>Зміст</summary>
      <ol>{hs.map(([b, i]) => <li key={i}><a href={`#s${i}`}>{b.x}</a></li>)}</ol>
    </details>
  );
}

function PriceTable({ slug }) {
  const groups = pricesFor(slug);
  if (!groups.length) return null;
  return (
    <section className="mx-ptab" id="ceny">
      <motion.div className="sec-head" {...rise}>
        <span className="kicker">Вартість</span>
        <h2>Ціни <em>з прайсу клініки</em></h2>
      </motion.div>
      {groups.map((g) => (
        <div key={g.group} className="dx-pg">
          <h3>{g.group}</h3>
          {g.items.slice(0, 14).map(([n, p], i) => <div key={i} className="prow"><span>{n}</span><b>{fmt(p)} ₴</b></div>)}
          {g.items.length > 14 && <Link className="prow__more" href="/tsiny/">Ще {g.items.length - 14} позицій у прайсі →</Link>}
        </div>
      ))}
    </section>
  );
}

const yearsSince = (y) => new Date().getFullYear() - y;

/* ───────── Послуга ───────── */
export function ServiceView({ slug, c, posts }) {
  const s = SERVICE_OF[slug];
  const [preset, setPreset] = useState(null);
  const book = (p) => { if (p) setPreset({ ...p, n: Math.random() }); goBook(); };
  const docs = DOCTORS.filter((d) => d.tags.includes(s.tag));
  const cases = CASES.filter((x) => (s.tag === 'protez' ? x.tags.includes('protez') : x.tags.includes(s.tag)));
  const lead = s.lead;
  return (
    <Shell onBook={() => book()} sticky={`Записатись: ${s.short.toLowerCase()}`}>
      <PageHero crumbs={[['/#services', 'Послуги'], [null, s.title]]} kicker={s.kicker} title={s.title} lead={lead} img={s.photo}>
        <div className="mx-shero__row">
          <span className="mx-shero__price"><small>від</small>{fmt(s.from)}<small>₴</small></span>
          <button className="btn btn--primary btn--lg" onClick={() => book()}>Записатися</button>
        </div>
      </PageHero>
      {c.subs.length > 0 && (
        <section className="mx-subs">
          <motion.div className="sec-head" {...rise}><span className="kicker">Напрямки</span><h2>Що <em>входить</em></h2></motion.div>
          <div className="mx-subs__grid">
            {c.subs.map((x) => <Link key={x.slug} href={`/poslugy/${slug}/${x.slug}/`} className="mx-sub"><b>{x.title.replace(/ у Вінниці$/, '')}</b><span>{x.teaser}…</span><em>Детальніше →</em></Link>)}
          </div>
        </section>
      )}
      <section className="mx-art"><Toc blocks={c.body} /><Article blocks={c.body} /></section>
      <PriceTable slug={slug} />
      {cases.length > 0 && <Cases tag={s.tag} limit={6} title={false} more={cases.length > 6} />}
      {docs.length > 0 && (
        <section className="dx-docs">
          <motion.div className="sec-head" {...rise}><span className="kicker">Лікарі</span><h2>Хто <em>лікує</em></h2></motion.div>
          <div className="dx-docs__grid">{docs.map((d, i) => <DocCard key={d.id} d={d} i={i} />)}</div>
        </section>
      )}
      <Faq items={c.faq} />
      {posts.length > 0 && <section className="mx-blog"><motion.div className="sec-head" {...rise}><span className="kicker">Блог</span><h2>Почитати <em>про це</em></h2></motion.div><div className="mx-blog__rail">{posts.map((p) => <PostCard key={p.slug} p={p} />)}</div></section>}
      <BookSection preset={preset} lockService={slug} title={[`${s.title}:`, 'обери лікаря і час']} />
    </Shell>
  );
}

/* ───────── Підпослуга ───────── */
export function SubView({ slug, x, next, count }) {
  const s = SERVICE_OF[slug];
  const title = x.title.replace(/ у Вінниці$/, '');
  return (
    <Shell sticky={`Записатись: ${s.short.toLowerCase()}`}>
      <PageHero crumbs={[['/#services', 'Послуги'], [`/poslugy/${slug}/`, s.title], [null, title]]} kicker={s.title} title={title} lead={x.body.find((b) => b.t === 'p')?.x} />
      <section className="mx-art"><Toc blocks={x.body} /><Article blocks={x.body.slice(1)} /></section>
      <Faq items={x.faq} />
      <BookSection lockService={slug} title={[`${title}:`, 'запис онлайн']} />
      {count > 1 && <Link href={`/poslugy/${slug}/${next.slug}/`} className="sp__next"><small>Далі в розділі «{s.title}»</small><b>{next.title.replace(/ у Вінниці$/, '')} →</b></Link>}
    </Shell>
  );
}

/* ───────── Лікарі ───────── */
function DocCard({ d, i = 0 }) {
  const free = useFirstFree(d.id);
  const p = DOCTOR_PAGES[d.id];
  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 2) * 0.08 }}>
      <Link href={`/likari/${d.id}/`} className="dx-doc">
        <span className="dx-doc__ph"><img src={d.photo} alt={d.full} loading="lazy" />{d.lead && <i>Головний лікар</i>}</span>
        <span className="dx-doc__txt">
          <b>{d.name}</b><small>{d.role}</small>
          <span className="dx-doc__meta"><em>{p.exp}</em>{free && <span><i />{free}</span>}</span>
        </span>
      </Link>
    </motion.div>
  );
}
export { DocCard };

export function DoctorsView() {
  return (
    <Shell>
      <PageHero crumbs={[[null, 'Лікарі']]} kicker="Команда" title="Наші" accent="лікарі" lead="Хірург-імплантолог, терапевт-ортопед, ортодонт і дитячий стоматолог. Відкрий профіль — там досвід, роботи, відгуки й вільні години." img="/img/team.jpg" />
      <section className="dx-docs"><div className="dx-docs__grid">{DOCTORS.map((d, i) => <DocCard key={d.id} d={d} i={i} />)}</div></section>
      <Reviews />
    </Shell>
  );
}

export function DoctorView({ id }) {
  const d = DOCTORS.find((x) => x.id === id);
  const p = DOCTOR_PAGES[id];
  const next = DOCTORS[(DOCTORS.indexOf(d) + 1) % DOCTORS.length];
  const free = useFirstFree(id);
  const [preset, setPreset] = useState({ doctor: id, n: 0 });
  const [cert, setCert] = useState(null);
  const [openCase, setOpenCase] = useState(null);
  const reviews = REVIEWS.filter((r) => r.doc === id);
  const cases = CASES.filter((c) => c.doctor === id);
  const services = SERVICES.filter((s) => d.tags.includes(s.tag) && s.tag !== 'consult');
  const book = () => { setPreset({ doctor: id, n: Math.random() }); goBook(); };
  return (
    <Shell onBook={book} sticky={`Записатись до: ${d.name.split(' ')[0]}`}>
      <section className="dx-dh">
        <div className="hero__grain" />
        <nav className="crumbs"><Link href="/">Головна</Link> / <Link href="/likari/">Лікарі</Link> / <span>{d.name}</span></nav>
        <div className="dx-dh__grid">
          <motion.div className="dx-dh__ph" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9 }}><img src={d.photo} alt={d.full} /></motion.div>
          <div>
            <motion.span className="kicker kicker--light" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{d.role}</motion.span>
            <h1 className="dx-dh__h1"><span className="line"><motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>{d.name}</motion.span></span></h1>
            <p className="dx-dh__full">{d.full}</p>
            <motion.div className="dx-dh__facts" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
              <div><b>{p.big}</b><span>{p.bigLabel}</span></div>
              {cases.length > 0 ? <div><b>{cases.length}</b><span>робіт на сайті</span></div> : reviews.length > 0 && <div><b>{reviews.length}</b><span>відгуки в Google</span></div>}
              {free && <div className="is-free"><b><i />{free.split(',')[0]}</b><span>найближчий вільний час: {free.split(', ')[1]}</span></div>}
            </motion.div>
            <div className="dx-dh__ctas">
              <button className="btn btn--primary btn--lg" onClick={book}>Записатися до лікаря</button>
              {p.instagram && <a className="btn btn--line" href={`https://www.instagram.com/${p.instagram}/`} target="_blank" rel="noreferrer">@{p.instagram} ↗</a>}
            </div>
          </div>
        </div>
      </section>
      <section className="dx-dabout">
        <motion.div className="sec-head" {...rise}><span className="kicker">Про лікаря</span><h2>Що <em>лікує</em></h2><p>{p.about}</p></motion.div>
        <div>
          <div className="dx-skills">{p.skills.map((s) => <span key={s}>{s}</span>)}</div>
          <div className="dx-dsvc">{services.map((s) => <Link key={s.slug} href={`/poslugy/${s.slug}/`} className="dx-dsvc__item"><span>{s.title}</span><b>від {fmt(s.from)} ₴ →</b></Link>)}</div>
        </div>
      </section>
      {cases.length > 0 && (
        <section className="mx-cases">
          <motion.div className="sec-head" {...rise}><span className="kicker kicker--light">Роботи лікаря</span><h2>До і <em>після</em></h2></motion.div>
          <div className="mx-cases__rail">{cases.map((c) => <button key={c.id} className="mx-case" onClick={() => setOpenCase(c)}><span className="mx-case__ph"><img src={c.img} alt={c.title} loading="lazy" /></span><span className="mx-case__t">{c.title}</span></button>)}</div>
          <CaseModal c={openCase} onClose={() => setOpenCase(null)} />
        </section>
      )}
      {(p.edu.length > 0 || p.certs.length > 0) && (
        <section className="dx-edu">
          <motion.div className="sec-head" {...rise}><span className="kicker">Освіта</span><h2>Дипломи й <em>курси</em></h2></motion.div>
          <ol className="dx-tree dx-tree--edu">{p.edu.map(([y, t]) => <li key={y + t}><b>{y}</b><span>{t}</span></li>)}</ol>
          {p.certs.length > 0 && <div className="dx-certs">{p.certs.map((c) => <button key={c} onClick={() => setCert(c)} aria-label="Сертифікат"><img src={c} alt="Сертифікат" loading="lazy" /></button>)}</div>}
        </section>
      )}
      {reviews.length > 0 && <Reviews list={reviews} title={false} />}
      <BookSection preset={preset} title={['Запис до лікаря:', d.name]} />
      <Link href={`/likari/${next.id}/`} className="sp__next"><small>Наступний лікар</small><b>{next.name} →</b></Link>
      <AnimatePresence>{cert && <motion.div className="dx-light" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setCert(null)}><img src={cert} alt="Сертифікат" /></motion.div>}</AnimatePresence>
    </Shell>
  );
}

/* ───────── Роботи / Ціни / Блог ───────── */
export function CasesView() {
  return (
    <Shell>
      <PageHero crumbs={[[null, 'Наші роботи']]} kicker="До і після" title="Наші" accent="роботи" lead={`${CASES.length} клінічних випадків з описом лікування й іменем лікаря: імплантація, брекети, вініри, коронки.`} img="/img/cases/case-14.jpg" />
      <Cases limit={99} more={false} title={false} />
    </Shell>
  );
}

export function PricesView() {
  return (
    <Shell>
      <PageHero crumbs={[[null, 'Ціни']]} kicker="Прайс" title="Ціни" accent="без сюрпризів" lead="Повний прайс Dr.Miller: послуги клініки й засоби догляду. Шукай за словом або відкрий розділ." />
      <PriceSearch full />
      <section className="mx-calc-cta"><Link href="/#implant" className="btn btn--primary btn--lg">Порахувати імплант під ключ →</Link></section>
    </Shell>
  );
}

export function BlogView({ posts: BLOG }) {
  const [q, setQ] = useState('');
  const list = BLOG.filter((p) => !q || p.title.toLowerCase().includes(q.toLowerCase()));
  const [first, ...rest] = list;
  return (
    <Shell>
      <PageHero crumbs={[[null, 'Блог']]} kicker="Блог Dr.Miller" title="Про зуби" accent="простою мовою" lead={`${BLOG.length} статей від лікарів клініки: що робити, коли болить, і як обрати лікування.`} />
      <section className="mx-bloglist">
        <div className="mx-search"><span aria-hidden>⌕</span><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Пошук статті: «вініри», «зуб мудрості»…" aria-label="Пошук статті" /></div>
        {first && <Link href={`/blog/${first.slug}/`} className="mx-feat"><img src={first.img} alt="" /><span><small>{first.date?.h} · {first.read} хв</small><b>{first.title}</b><em>{first.desc}</em></span></Link>}
        <div className="mx-blog__grid">{rest.map((p) => <PostCard key={p.slug} p={p} />)}</div>
      </section>
    </Shell>
  );
}

export function PostView({ p, more }) {
  return (
    <Shell>
      <article className="mx-postpage">
        <section className="pg-hero mx-post-hero">
          <nav className="crumbs"><Link href="/">Головна</Link> / <Link href="/blog/">Блог</Link></nav>
          <small className="mx-post-hero__meta">{p.date?.h} · {p.read} хв читання</small>
          <h1 className="mx-post-hero__h1">{p.title}</h1>
          {p.img && <img className="mx-post-hero__img" src={p.img} alt="" />}
        </section>
        <section className="mx-art"><Toc blocks={p.body} /><Article blocks={p.body} /></section>
        <Faq items={p.faq} />
      </article>
      <section className="mx-cta">
        <h2>Є питання до лікаря? <em>Запишись на консультацію</em></h2>
        <button className="btn btn--primary btn--lg" onClick={() => goBook()}>Записатися онлайн</button>
      </section>
      <section className="mx-blog"><motion.div className="sec-head" {...rise}><span className="kicker">Ще статті</span></motion.div><div className="mx-blog__rail">{more.map((x) => <PostCard key={x.slug} p={x} />)}</div></section>
      <BookSection />
    </Shell>
  );
}

/* ───────── Про клініку / Відгуки / Контакти ───────── */
export function AboutView() {
  const [open, setOpen] = useState(null);
  return (
    <Shell>
      <PageHero crumbs={[[null, 'Про клініку']]} kicker="Про клініку" title="Dr.Miller —" accent="сімейна стоматологія" lead="Лікуємо дорослих і дітей: від профілактики й першого молочного зуба до складної хірургії та імплантації за світовими протоколами." img="/img/team-all.jpg" />
      <section className="mx-about">
        <motion.div className="sec-head" {...rise}>
          <span className="kicker">Як ми працюємо</span>
          <h2>Для нас на першому місці — <em>пацієнт, навіть найменший</em></h2>
          <p>Ведемо облікову картку з переліком усіх процедур, нагадуємо про планові огляди й наступний візит, приймаємо оплату готівкою й карткою. Після лікування даємо гарантію.</p>
        </motion.div>
        <div className="mx-facts">
          {[['з 2002', 'практикує головний лікар'], ['25', 'робіт до/після на сайті'], ['4.6', 'оцінка в Google'], ['6 днів', 'на тиждень, Пн–Сб']].map(([b, s]) => <div key={s}><b>{b}</b><span>{s}</span></div>)}
        </div>
      </section>
      <Tech />
      <section className="mx-gallery" id="gallery">
        <motion.div className="sec-head" {...rise}><span className="kicker">Галерея</span><h2>Клініка й <em>команда</em></h2></motion.div>
        <div className="mx-gallery__grid">{GALLERY.map((g, i) => <button key={g.src} className={`mx-g mx-g--${i}`} onClick={() => setOpen(g)}><img src={g.src} alt={g.alt} loading="lazy" /></button>)}</div>
        <AnimatePresence>{open && <motion.div className="dx-light" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}><img src={open.src} alt={open.alt} /></motion.div>}</AnimatePresence>
      </section>
      <section className="dx-docs"><motion.div className="sec-head" {...rise}><span className="kicker">Команда</span><h2>Наші <em>лікарі</em></h2></motion.div><div className="dx-docs__grid">{DOCTORS.map((d, i) => <DocCard key={d.id} d={d} i={i} />)}</div></section>
      <Reviews />
    </Shell>
  );
}

export function ReviewsView() {
  return (
    <Shell>
      <PageHero crumbs={[[null, 'Відгуки']]} kicker="Відгуки" title="Що кажуть" accent="пацієнти" lead="Відгуки з Google Maps — дослівно, з датою й іменем лікаря." />
      <section className="mx-revgrid">
        {REVIEWS.map((r) => (
          <blockquote key={r.name} className="dx-quote-card">
            <p>{r.text}</p>
            <footer><b>{r.name}</b><span className="mx-rev__date">{r.date} · Google</span>{r.doc && <Link href={`/likari/${r.doc}/`}>лікар: {DOCTORS.find((d) => d.id === r.doc).name} →</Link>}</footer>
          </blockquote>
        ))}
      </section>
      <section className="mx-cta"><h2>Лікувались у нас? <em>Залиште відгук</em></h2><a className="btn btn--primary btn--lg" href="https://g.page/r/CUBXLk7kARLNEAE/review" target="_blank" rel="noreferrer">Написати відгук у Google ↗</a></section>
    </Shell>
  );
}

export function ContactsView() {
  return (
    <Shell>
      <PageHero crumbs={[[null, 'Контакти']]} kicker="Контакти" title="Порика, 40 —" accent="Вінниця" lead="Пн–Пт 09:00–20:00, Сб 09:00–16:00, неділя — вихідний." />
      <section className="dx-contacts">
        <div className="dx-contacts__list">
          {CLINIC.phones.map((p) => <a key={p} className="dx-ci" href={phoneHref(p)}><small>Телефон</small><b>{p}</b></a>)}
          <a className="dx-ci" href={`mailto:${CLINIC.email}`}><small>Пошта</small><b>{CLINIC.email}</b></a>
          <a className="dx-ci" href={CLINIC.instagram} target="_blank" rel="noreferrer"><small>Instagram</small><b>@dr.miller.vn ↗</b></a>
          <a className="dx-ci" href={CLINIC.facebook} target="_blank" rel="noreferrer"><small>Facebook</small><b>dr.miller.vn ↗</b></a>
          <div className="dx-ci"><small>Адреса</small><b>{CLINIC.address}</b></div>
        </div>
        <div className="dx-map">
          <iframe title="Dr.Miller на карті" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://maps.google.com/maps?q=${encodeURIComponent('Порика 40, Вінниця')}&z=16&hl=uk&output=embed`} />
          <a className="btn btn--primary" href={`https://maps.google.com/?q=${encodeURIComponent(CLINIC.mapQuery)}`} target="_blank" rel="noreferrer">Прокласти маршрут ↗</a>
        </div>
      </section>
      <BookSection />
    </Shell>
  );
}
