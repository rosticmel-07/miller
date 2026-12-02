'use client';
// Лоадер Dr.Miller: імплант збирається на очах — гвинт вкручується в ясна, далі абатмент і коронка.
import { useEffect, useState } from 'react';
import { BRAND } from './client';

const STEPS = [
  [0, 'вкручуємо імплант'],
  [45, 'ставимо абатмент'],
  [72, 'фіксуємо коронку'],
  [100, 'посмішка готова'],
];

export default function Loader({ onDone }) {
  const [pct, setPct] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    document.documentElement.style.overflow = 'hidden';
    const start = performance.now();
    const DUR = 2300;
    let raf;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / DUR);
      setPct(Math.round((1 - Math.pow(1 - p, 2.4)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        setTimeout(() => setLeaving(true), 420);
        setTimeout(() => { document.documentElement.style.overflow = ''; onDone?.(); }, 1300);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); document.documentElement.style.overflow = ''; };
  }, [onDone]);

  const k = (a, b) => Math.max(0, Math.min(1, (pct - a) / (b - a)));
  const screw = k(0, 45); // 0..1 — гвинт заходить у ясна
  const abut = k(45, 70);
  const crown = k(70, 96);
  const label = [...STEPS].reverse().find(([p]) => pct >= p)[1];
  const threads = Array.from({ length: 7 }, (_, i) => 74 + i * 8);

  return (
    <div className={`loader ${leaving ? 'is-leaving' : ''}`} aria-label="Завантаження">
      <div className="loader__stage">
        <svg className="mx-imp" viewBox="0 0 120 150" aria-hidden>
          {/* коронка */}
          <g style={{ transform: `translateY(${(1 - crown) * -46}px)`, opacity: crown }}>
            <path d="M34 34 C30 18 44 10 60 14 C76 10 90 18 86 34 C84 44 80 52 74 56 L46 56 C40 52 36 44 34 34 Z" style={{ fill: '#fff' }} />
            <path d="M42 22 C48 18 54 19 58 21" style={{ stroke: 'var(--accent-soft)', strokeWidth: 3, fill: 'none', strokeLinecap: 'round' }} />
          </g>
          {/* абатмент */}
          <g style={{ transform: `translateY(${(1 - abut) * -26}px)`, opacity: abut }}>
            <path d="M50 56 L70 56 L67 70 L53 70 Z" style={{ fill: 'var(--accent-soft)' }} />
          </g>
          {/* гвинт */}
          <g style={{ transform: `translateY(${(1 - screw) * -52}px)` }}>
            <path d="M52 70 L68 70 L66 128 Q60 138 54 128 Z" style={{ fill: 'var(--accent)' }} />
            {threads.map((y, i) => (
              <path key={y} d={`M49 ${y} L71 ${y - 5}`} style={{ stroke: 'var(--accent2)', strokeWidth: 3, strokeLinecap: 'round', opacity: 0.25 + screw * 0.75, transform: `rotate(${screw * 360 * 3 + i}deg)`, transformOrigin: `60px ${y}px` }} />
            ))}
          </g>
          {/* ясна і кістка */}
          <path d="M8 74 C30 66 44 72 60 72 C76 72 90 66 112 74 L112 150 L8 150 Z" style={{ fill: 'color-mix(in srgb, var(--accent) 22%, transparent)' }} />
          <path d="M8 74 C30 66 44 72 60 72 C76 72 90 66 112 74" style={{ stroke: 'var(--accent2)', strokeWidth: 2, fill: 'none', opacity: 0.6 }} />
        </svg>
        <div className="loader__meta">
          <span className="loader__pct">{pct}</span>
          <span className="loader__label">{label}</span>
        </div>
      </div>
      <div className="loader__brand">{`${BRAND.name} · ${BRAND.city}`.toUpperCase()}</div>
    </div>
  );
}
