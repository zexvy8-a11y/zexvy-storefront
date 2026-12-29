'use client';
import {useEffect, useRef} from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import {useI18n} from './Locale';

const Hero3D = dynamic(() => import('./Hero3D'), {ssr: false});

const spots = [[7, 9], [18, 42], [70, 8], [78, 66], [26, 6], [22, 58], [60, 3], [60, 72]];
const klassySpots = [[18, 34], [8, 68], [70, 8], [78, 66], [26, 6], [18, 66], [60, 3], [60, 72]];

export default function HomeHero() {
  const root = useRef(null);
  const {t} = useI18n();
  const sides = [
    {k: 'drip', icons: ['🔥', '⚡', '🛹', '🎧', '👟', '🧢', '👕', '👖'], tag: t('freshDrop'), label: t('shopDrip')},
    {k: 'klassy', icons: ['👑', '🕰️', '🗝️', '⛵', '🎩', '👔', '🧥', '👞'], tag: t('oldMoney'), label: t('shopKlassy')}
  ];
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.timeline()
        .from('.drip', {yPercent: -100, duration: .8, ease: 'power4.inOut'})
        .from('.klassy', {yPercent: 100, duration: 1.2, ease: 'power3.inOut'}, '<')
        .from('h2 span', {y: 80, opacity: 0, stagger: .06, duration: .6}, '-=.5');
    }, root);
    return () => ctx.revert();
  }, []);
  return <section ref={root} className="home" dir="ltr" aria-label="Drip and Klassy">
    {sides.map(s => <Link key={s.k} href={`/${s.k}`} className={`side ${s.k}`} aria-label={s.label}>
      <div className="side-face">
        <h2>{[...s.k.toUpperCase()].map((c, i) => <span key={i}>{c}</span>)}</h2>
        {s.icons.map((c, i) => {
          const pos = (s.k === 'klassy' ? klassySpots : spots)[i];
          return <i key={c} aria-hidden className={`st${pos[0] < 25 ? ' st-near-logo' : ''}`} style={{top: pos[0] + '%', left: pos[1] + '%', animationDelay: -i * .5 + 's'}}>{c}</i>;
        })}
        <i className="st tag">{s.tag}</i>
      </div>
    </Link>)}
    <Hero3D/>
    <p className="scrollhint">{t('scrollHint')}</p>
  </section>;
}
