'use client';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import Loader from './Loader';
import Booking from './Booking';
import { Header, Footer, StickyBar } from './Chrome';
import { Hero, ImplantCalc, Cases, Kids, Tech, PriceSearch, Reviews, BlogTeaser, Faq, rise } from './Miller';
import { DocCard } from './Pages';
import { SERVICES, DOCTORS } from './client';
import { fmt } from './slots';

const TICKER = ['Сертифікований центр Osstem', 'Імпланти ICX і Straumann', 'Лікування під мікроскопом', 'КТ і цифровий рентген на місці', 'Окремий дитячий кабінет', 'Пн–Сб, без вихідних у суботу'];

function Ticker() {
  const row = [...TICKER, ...TICKER];
  return <div className="ticker" aria-hidden><div className="ticker__track">{row.map((t, i) => <span key={i}>{t}<i>✦</i></span>)}</div></div>;
}

function Services() {
  const n = SERVICES.length;
  return (
    <section className="svc" id="services">
      <motion.div className="sec-head" {...rise}>
        <span className="kicker">Послуги</span>
        <h2>Усе для зубів <em>під одним дахом</em></h2>
        <p>Ціни «від» — з прайсу клініки. У кожної послуги своя сторінка з цінами, роботами і записом.</p>
      </motion.div>
      <div className="bento">
        {SERVICES.map((s, i) => (
          <motion.div key={s.slug} className={`tile tile--${i} ${i === 0 || (i === n - 1 && (n - 1) % 2 === 1) ? 'tile--wide' : ''}`} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ delay: (i % 2) * 0.08, duration: 0.7 }}>
            <Link href={`/poslugy/${s.slug}/`} className="tile__link">
              {s.photo ? <img className="tile__img" src={s.photo} alt="" loading="lazy" /> : <span className="tile__pattern" />}
              <span className="tile__shade" />
              <span className="tile__kicker">{s.kicker}</span>
              <span className="tile__body"><b className="tile__title">{s.title}</b><span className="tile__price"><small>від</small> {fmt(s.from)} ₴</span></span>
              <span className="tile__arrow">↗</span>
            </Link>
          </motion.div>
        ))}
        <motion.div className="tile tile--consult" style={{ '--cs': (4 - ((3 + n) % 4)) % 4 || 4 }} {...rise}>
          <Link href="/tsiny/" className="tile__link">
            <span className="tile__kicker">Повний прайс</span>
            <span className="tile__body"><b className="tile__title">Увесь прайс з пошуком</b><span className="tile__price">Знайти ціну →</span></span>
            <span className="tile__arrow">→</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function Team() {
  return (
    <section className="dx-docs mx-team" id="team">
      <motion.div className="sec-head" {...rise}>
        <span className="kicker">Лікарі</span>
        <h2>Четверо лікарів — <em>уся родина під наглядом</em></h2>
        <p>Хірург-імплантолог, терапевт-ортопед, ортодонт і дитячий стоматолог. Біля кожного — найближчий вільний час.</p>
      </motion.div>
      <div className="dx-docs__grid">{DOCTORS.map((d, i) => <DocCard key={d.id} d={d} i={i} />)}</div>
    </section>
  );
}

function BookingSection({ preset }) {
  return (
    <section className="booksec" id="book">
      <div className="booksec__inner">
        <motion.div className="booksec__copy" {...rise}>
          <span className="kicker kicker--light">Онлайн-запис</span>
          <h2>Вільні години лікарів — <em>просто тут</em></h2>
          <ul className="ticks">
            <li>Обираєш послугу, лікаря й годину — без очікування дзвінка</li>
            <li>Підтвердження приходить одразу в Telegram</li>
            <li>Нагадування за добу й за 2 години — візит не загубиться</li>
          </ul>
        </motion.div>
        <motion.div className="booksec__widget" {...rise}><Booking preset={preset} /></motion.div>
      </div>
    </section>
  );
}

export default function HomeView({ posts, total }) {
  const [loading, setLoading] = useState(true);
  const [preset, setPreset] = useState(null);
  const done = useCallback(() => setLoading(false), []);
  useEffect(() => {
    try { if (sessionStorage.getItem('mx-loaded')) setLoading(false); sessionStorage.setItem('mx-loaded', '1'); } catch {}
  }, []);
  const goBook = (p) => {
    if (p) setPreset({ ...p, n: Math.random() });
    document.getElementById('book')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  return (
    <>
      {loading && <Loader onDone={done} />}
      <Header onBook={() => goBook()} />
      <main>
        <Hero onBook={goBook} />
        <Ticker />
        <Services />
        <ImplantCalc onBook={goBook} />
        <Cases />
        <Kids onBook={goBook} />
        <Team />
        <BookingSection preset={preset} />
        <Reviews />
        <Tech />
        <PriceSearch />
        <BlogTeaser posts={posts} total={total} />
        <Faq />
      </main>
      <Footer onBook={() => goBook()} />
      <StickyBar onBook={() => goBook()} />
    </>
  );
}
