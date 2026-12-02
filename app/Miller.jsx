'use client';
// Секції Dr.Miller (не з набору): hero-фото, калькулятор імпланта, роботи з фільтром, дитяча зона, обладнання, пошук по прайсу, блог, відгуки, FAQ.
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, animate } from 'motion/react';
import { DOCTORS, REVIEWS, RATING, PRICES, CLINIC, HOME_FAQ, SERVICES } from './client';
import CASES from './content/cases.json';
import { fmt } from './slots';

export const rise = {
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
};
const byId = Object.fromEntries(DOCTORS.map((d) => [d.id, d]));

function Num({ value }) {
  const [v, setV] = useState(value);
  useEffect(() => {
    const c = animate(v, value, { duration: 0.6, ease: [0.22, 1, 0.36, 1], onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return <>{fmt(v)}</>;
}

/* ───────── HERO ───────── */
export function Hero({ onBook }) {
  return (
    <section className="mx-hero" id="top">
      <motion.img className="mx-hero__bg" src="/img/team-moss.jpg" alt="Команда Dr.Miller" initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }} />
      <div className="mx-hero__shade" />
      <div className="mx-hero__copy">
        <motion.a href="#reviews" className="mx-rating" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <b>{RATING.score}</b><span className="mx-stars" style={{ '--r': RATING.score }} aria-hidden /><small>{RATING.source}</small>
        </motion.a>
        <h1 className="mx-hero__h1">
          {['Сімейна стоматологія', 'у Вінниці, де'].map((w, i) => (
            <span key={w} className="line"><motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.25 + i * 0.08, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>{w}</motion.span></span>
          ))}
          <span className="line"><motion.span className="accent" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.41, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>лікують усю родину</motion.span></span>
        </h1>
        <motion.p className="mx-hero__sub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
          Від першого молочного зуба до імплантів Osstem і Straumann. Вільні години лікарів — тут, запис за хвилину.
        </motion.p>
        <motion.div className="mx-hero__ctas" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
          <button className="btn btn--primary btn--lg" onClick={() => onBook()}>Записатися онлайн</button>
          <a className="btn btn--line" href="#implant">Ціна імпланта</a>
        </motion.div>
        <motion.div className="mx-quick" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
          {[['Дитина боїться', 'dytyacha-stomatolohiya'], ['Болить зуб', 'konsultatsiya'], ['Брекети', 'ortodontiya'], ['Нема зуба', 'implantatsiya']].map(([l, s]) => (
            <Link key={s} href={`/poslugy/${s}/`}>{l} →</Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ───────── Імплант під ключ ───────── */
const SYS = [
  { id: 'osstem', name: 'Osstem', land: 'Південна Корея', implant: 19600, former: 2600, zr: 9700 + 5200, mk: 8100 + 5200, note: 'Клініка — сертифікований центр Osstem' },
  { id: 'icx', name: 'ICX', land: 'Німеччина', implant: 28970, former: 2600, zr: 9700 + 5200, mk: 8100 + 5200, note: 'Стерильна система No Touch' },
  { id: 'straumann', name: 'Straumann', land: 'Швейцарія', implant: 42500, former: 3100, zr: 12000, mk: 10200, note: 'Виробник дає довічну гарантію' },
];
export function ImplantCalc({ onBook }) {
  const [sys, setSys] = useState('osstem');
  const [n, setN] = useState(1);
  const [crown, setCrown] = useState('zr');
  const [ext, setExt] = useState(false);
  const [bone, setBone] = useState(false);
  const s = SYS.find((x) => x.id === sys);
  const rows = useMemo(() => {
    const r = [];
    if (ext) r.push([`Видалення зуба під імплантацію × ${n}`, 1600 * n]);
    if (bone) r.push(['Кісткова пластика', 14000]);
    r.push([`Імплант ${s.name} × ${n}`, s.implant * n]);
    r.push([`Формувач ясен × ${n}`, s.former * n]);
    r.push([`${crown === 'zr' ? 'Цирконієва' : 'Металокерамічна'} коронка${s.id === 'straumann' ? ' на індивідуальному абатменті' : ' + індивідуальний абатмент'} × ${n}`, s[crown] * n]);
    return r;
  }, [s, n, crown, ext, bone]);
  const total = rows.reduce((a, [, v]) => a + v, 0);
  return (
    <section className="mx-calc" id="implant">
      <motion.div className="sec-head" {...rise}>
        <span className="kicker">Калькулятор</span>
        <h2>Скільки коштує <em>імплант під ключ</em></h2>
        <p>Не лише сам імплант, а все до готового зуба: формувач, абатмент і коронка. Ціни з прайсу клініки.</p>
      </motion.div>
      <motion.div className="mx-calc__box" {...rise}>
        <small className="mx-lbl">Система імплантів</small>
        <div className="mx-sys">
          {SYS.map((x) => (
            <button key={x.id} className={sys === x.id ? 'is-on' : ''} onClick={() => setSys(x.id)}>
              <b>{x.name}</b><span>{x.land}</span><em>{fmt(x.implant)} ₴</em>
            </button>
          ))}
        </div>
        <p className="mx-sys__note">✓ {s.note}</p>
        <div className="mx-calc__row">
          <div>
            <small className="mx-lbl">Скільки зубів</small>
            <div className="mx-step"><button onClick={() => setN(Math.max(1, n - 1))} aria-label="Менше">−</button><b>{n}</b><button onClick={() => setN(Math.min(8, n + 1))} aria-label="Більше">+</button></div>
          </div>
          <div>
            <small className="mx-lbl">Коронка</small>
            <div className="dx-seg">{[['zr', 'Цирконій'], ['mk', 'Металокераміка']].map(([k, l]) => <button key={k} className={crown === k ? 'is-on' : ''} onClick={() => setCrown(k)}>{l}</button>)}</div>
          </div>
        </div>
        <div className="mx-toggles">
          <label><input type="checkbox" checked={ext} onChange={(e) => setExt(e.target.checked)} /> <span>Зуб ще треба видалити</span></label>
          <label><input type="checkbox" checked={bone} onChange={(e) => setBone(e.target.checked)} /> <span>Може знадобитися кісткова пластика</span></label>
        </div>
        <div className="mx-sum">
          {rows.map(([k, v]) => <div key={k} className="prow"><span>{k}</span><b>{fmt(v)} ₴</b></div>)}
          <div className="mx-total"><span>Разом</span><b><Num value={total} /> ₴</b></div>
          <p className="mx-note">Орієнтовно, за прайсом Dr.Miller. КТ, анестезія і стерильний набір — окремо. Точний план — після консультації й КТ.</p>
        </div>
        <button className="btn btn--primary btn--lg btn--block" onClick={() => onBook({ service: 'implantatsiya' })}>Записатися на консультацію імплантолога</button>
      </motion.div>
    </section>
  );
}

/* ───────── Роботи ───────── */
const CASE_TABS = [['all', 'Усі'], ['implant', 'Імплантація'], ['ortho', 'Брекети'], ['aesthetic', 'Вініри'], ['protez', 'Коронки']];
export function CaseModal({ c, onClose }) {
  useEffect(() => { document.documentElement.style.overflow = c ? 'hidden' : ''; return () => { document.documentElement.style.overflow = ''; }; }, [c]);
  return (
    <AnimatePresence>
      {c && (
        <motion.div className="dx-sheet" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.article className="dx-sheet__body" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 30, stiffness: 260 }} onClick={(e) => e.stopPropagation()}>
            <button className="dx-sheet__x" onClick={onClose} aria-label="Закрити">×</button>
            <img className="dx-sheet__cover" src={c.img} alt={c.title} />
            <h3>{c.title}</h3>
            <p className="mx-case__intro">{c.intro}</p>
            {c.done.length > 0 && <div className="dx-sheet__cols"><div><small>Що зробили</small><ul className="is-done">{c.done.map((x) => <li key={x}>{x}</li>)}</ul></div></div>}
            {c.result && <p className="dx-sheet__res">{c.result}</p>}
            {c.doctor && byId[c.doctor] && <Link className="mx-case__doc" href={`/likari/${c.doctor}/`}><img src={byId[c.doctor].photo} alt="" /><span><small>Лікар</small><b>{byId[c.doctor].name}</b></span>→</Link>}
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
export function Cases({ limit = 8, tag = null, title = true, more = true }) {
  const [f, setF] = useState(tag || 'all');
  const [open, setOpen] = useState(null);
  const list = CASES.filter((c) => f === 'all' || c.tags.includes(f)).slice(0, limit);
  return (
    <section className="mx-cases" id="works">
      {title && (
        <motion.div className="sec-head" {...rise}>
          <span className="kicker kicker--light">Наші роботи</span>
          <h2>{CASES.length} історій <em>до і після</em></h2>
          <p>Кожна — з описом лікування й іменем лікаря. Натисни на роботу, щоб прочитати.</p>
        </motion.div>
      )}
      {!tag && <div className="chips mx-chips">{CASE_TABS.map(([k, l]) => <button key={k} className={`chipf ${f === k ? 'is-on' : ''}`} onClick={() => setF(k)}>{l}</button>)}</div>}
      <motion.div className="mx-cases__rail" layout>
        {list.map((c) => (
          <motion.button key={c.id} layout className="mx-case" onClick={() => setOpen(c)} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="mx-case__ph"><img src={c.img} alt={c.title} loading="lazy" /></span>
            <span className="mx-case__t">{c.title}</span>
            {c.doctor && byId[c.doctor] && <small>{byId[c.doctor].name}</small>}
          </motion.button>
        ))}
      </motion.div>
      {more && <Link href="/roboty/" className="btn btn--line mx-more">Усі {CASES.length} робіт →</Link>}
      <CaseModal c={open} onClose={() => setOpen(null)} />
    </section>
  );
}

/* ───────── Дитяча зона ───────── */
export function Kids({ onBook }) {
  const kidReviews = REVIEWS.filter((r) => r.doc === 'kuchuhurna');
  return (
    <section className="mx-kids" id="kids">
      <div className="mx-kids__photos">
        <motion.img src="/img/clinic/kids-room.jpg" alt="Дитячий кабінет Dr.Miller" {...rise} />
        <motion.img src="/img/clinic/kids-chill.jpg" alt="Зона очікування з іграшками" {...rise} />
      </div>
      <div>
        <motion.div className="sec-head" {...rise}>
          <span className="kicker">Дітям</span>
          <h2>Сюди дитина <em>йде без сліз</em></h2>
          <p>Окремий дитячий кабінет і лікарка, яка понад 12 років працює з дітьми. Можна почати з адаптаційного прийому, щоб дитина спершу познайомилася з лікаркою.</p>
        </motion.div>
        <div className="mx-kids__prices">
          {[['Адаптаційний прийом', 400], ['Герметизація фісур, 1 зуб', 700], ['Реставрація молочного зуба', 750], ['Дитяча професійна чистка', 1000]].map(([n, p]) => <div key={n}><span>{n}</span><b>{fmt(p)} ₴</b></div>)}
        </div>
        {kidReviews[1] && <blockquote className="mx-kids__q">«{kidReviews[1].text}»<footer>— {kidReviews[1].name}, відгук у Google</footer></blockquote>}
        <div className="mx-kids__ctas">
          <button className="btn btn--primary" onClick={() => onBook({ service: 'dytyacha-stomatolohiya' })}>Записати дитину</button>
          <Link className="btn btn--ghost" href="/likari/kuchuhurna/">Про лікарку →</Link>
        </div>
      </div>
    </section>
  );
}

/* ───────── Обладнання ───────── */
const TECH = [
  ['Мікроскоп', 'Лікування каналів і карієсу під збільшенням', '/img/clinic/tools.jpg'],
  ['КТ і цифровий рентген Gendex', 'Знімок на місці, без поїздок містом', '/img/clinic/diagnosis.jpg'],
  ['Сканер 3Shape', 'Цифрові відбитки замість маси', '/img/clinic/care2.jpg'],
  ['Magic Smile', 'Офісне відбілювання за один візит', '/img/clinic/whitening.jpg'],
  ['Сертифікований центр Osstem', 'Імпланти Osstem, ICX і Straumann', '/img/clinic/osstem.jpg'],
  ['Італійські крісла', 'І дезінфекція кабінету після кожного пацієнта', '/img/clinic/room1.jpg'],
];
export function Tech() {
  return (
    <section className="mx-tech">
      <motion.div className="sec-head" {...rise}>
        <span className="kicker kicker--light">Обладнання</span>
        <h2>Чим <em>лікуємо</em></h2>
      </motion.div>
      <div className="mx-tech__rail">
        {TECH.map(([t, d, img], i) => (
          <motion.div key={t} className="mx-tech__card" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
            <img src={img} alt={t} loading="lazy" />
            <div><b>{t}</b><span>{d}</span></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ───────── Пошук по прайсу ───────── */
const SHOP = /щітк|паст|гел|ополіск|FrezyDerm|VITIS|Amway|HEY YOU/i;
export function PriceSearch({ full = false }) {
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(full ? null : -1);
  const groups = PRICES.filter((g) => full || !SHOP.test(g.group));
  const hits = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (s.length < 2) return null;
    const score = ([n, , g]) => (g.toLowerCase().includes(s) ? 0 : 2) + (n.toLowerCase().indexOf(s) < 20 ? 0 : 1);
    return groups.flatMap((g) => g.items.filter(([n]) => n.toLowerCase().includes(s)).map((it) => [...it, g.group])).sort((x, y) => score(x) - score(y)).slice(0, full ? 80 : 8);
  }, [q, groups, full]);
  const total = groups.reduce((n, g) => n + g.items.length, 0);
  return (
    <section className={`mx-price ${full ? 'mx-price--full' : ''}`} id="prices">
      {!full && (
        <motion.div className="sec-head" {...rise}>
          <span className="kicker">Прайс</span>
          <h2>{total} цін — <em>знайди свою</em></h2>
          <p>Повний прайс клініки. Почни вводити: «пломба», «імплант», «брекети».</p>
        </motion.div>
      )}
      <div className="mx-search">
        <span aria-hidden>⌕</span>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Що шукаєш? Наприклад, «коронка»" aria-label="Пошук по прайсу" />
        {q && <button onClick={() => setQ('')} aria-label="Очистити">×</button>}
      </div>
      {hits && (
        <div className="mx-hits">
          {hits.length ? hits.map(([n, p, g], i) => <div key={i} className="prow"><span>{n}<small>{g}</small></span><b>{fmt(p)} ₴</b></div>) : <p className="mx-note">Нічого не знайшли. Спробуй інше слово або зателефонуй: {CLINIC.phones[0]}</p>}
        </div>
      )}
      {!hits && full && (
        <div className="acc mx-acc">
          {groups.map((g, i) => (
            <div key={g.group} className={`acc__item ${open === i ? 'is-open' : ''}`}>
              <button className="acc__head" onClick={() => setOpen(open === i ? null : i)}><span>{g.group}</span><small>{g.items.length} поз.</small><i /></button>
              <div className="acc__body"><div>{g.items.map(([n, p], i) => <div key={i} className="prow"><span>{n}</span><b>{fmt(p)} ₴</b></div>)}</div></div>
            </div>
          ))}
        </div>
      )}
      {!full && !hits && (
        <div className="mx-popular">
          {['Первинна консультація', 'Встановлення імплантату Osstem', 'Лікування карієсу (1 ступінь складності)', 'Встановлення металевої лігатурної брекет системи (одна щелепа)', 'Виготовлення цирконієвої коронки, препарування зуба і фіксація', 'Відбілювання системою Magic Smile'].map((name) => {
            const it = PRICES.flatMap((g) => g.items).find(([n]) => n === name);
            return it ? <div key={name} className="prow"><span>{name}</span><b>{fmt(it[1])} ₴</b></div> : null;
          })}
          <Link className="prow__more" href="/tsiny/">Увесь прайс →</Link>
        </div>
      )}
    </section>
  );
}

/* ───────── Відгуки ───────── */
export function Reviews({ list = REVIEWS, title = true }) {
  return (
    <section className="mx-rev" id="reviews">
      {title && (
        <motion.div className="mx-rev__head" {...rise}>
          <div className="mx-rev__score"><b>{RATING.score}</b><span className="mx-stars" style={{ '--r': RATING.score }} aria-hidden /><small>{RATING.source}</small></div>
          <h2>Що пишуть <em>пацієнти</em></h2>
        </motion.div>
      )}
      <div className="dx-rev__rail">
        {list.map((r, i) => (
          <motion.blockquote key={r.name} className="dx-quote-card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 3) * 0.06 }}>
            <p>{r.text}</p>
            <footer><b>{r.name}</b><span className="mx-rev__date">{r.date} · Google</span>{r.doc && byId[r.doc] && <Link href={`/likari/${r.doc}/`}>лікар: {byId[r.doc].name} →</Link>}</footer>
          </motion.blockquote>
        ))}
      </div>
    </section>
  );
}

/* ───────── Блог ───────── */
export function BlogTeaser({ posts, total }) {
  return (
    <section className="mx-blog">
      <motion.div className="sec-head" {...rise}>
        <span className="kicker">Блог</span>
        <h2>Лікарі <em>пояснюють</em></h2>
        <p>{total} статей про зуби простою мовою: що робити, коли болить, і як обрати лікування.</p>
      </motion.div>
      <div className="mx-blog__rail">
        {posts.map((p) => <PostCard key={p.slug} p={p} />)}
      </div>
      <Link href="/blog/" className="btn btn--ghost mx-more">Усі статті →</Link>
    </section>
  );
}
export function PostCard({ p }) {
  return (
    <Link href={`/blog/${p.slug}/`} className="mx-post">
      {p.img && <span className="mx-post__ph"><img src={p.img} alt="" loading="lazy" /></span>}
      <span className="mx-post__txt">
        <small>{p.date?.h} · {p.read} хв</small>
        <b>{p.title}</b>
      </span>
    </Link>
  );
}

/* ───────── FAQ ───────── */
export function Faq({ items = HOME_FAQ, title = ['Часті', 'питання'] }) {
  if (!items?.length) return null;
  return (
    <section className="dx-faq">
      <motion.div className="sec-head" {...rise}>
        <span className="kicker">Питання</span>
        <h2>{title[0]} <em>{title[1]}</em></h2>
      </motion.div>
      <div className="dx-faq__list">{items.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
    </section>
  );
}

export const SERVICE_OF = Object.fromEntries(SERVICES.map((s) => [s.slug, s]));
