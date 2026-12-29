'use client';
import Link from 'next/link';
import {usePathname, useRouter} from 'next/navigation';
import {useState} from 'react';
import Logo from './Logo';
import {useI18n} from './Locale';

export default function Header() {
  const home = usePathname() === '/';
  const {t, locale, setLocale} = useI18n();
  const router = useRouter();
  const [q, setQ] = useState('');

  function onSearch(e) {
    e.preventDefault();
    const query = q.trim();
    router.push(query ? `/search?q=${encodeURIComponent(query)}` : '/search');
  }

  return <header className="sitehead">
    {!home && <Logo size="sm"/>}
    <nav className="sitenav" aria-label={t('collections')}>
      <Link href="/drip">{t('drip')}</Link>
      <Link href="/klassy">{t('klassy')}</Link>
    </nav>
    <form className="searchform" role="search" onSubmit={onSearch}>
      <label className="sr-only" htmlFor="site-search">{t('search')}</label>
      <input id="site-search" value={q} onChange={e => setQ(e.target.value)} placeholder={t('searchPlaceholder')} />
      <button type="submit" className="btn3d">{t('searchSubmit')}</button>
    </form>
    <div className="langswitch" role="group" aria-label={t('switchLang')}>
      <button type="button" className="btn3d" aria-pressed={locale === 'en'} onClick={() => setLocale('en')}>{t('langEn')}</button>
      <button type="button" className="btn3d" aria-pressed={locale === 'ar'} onClick={() => setLocale('ar')}>{t('langAr')}</button>
    </div>
  </header>;
}
