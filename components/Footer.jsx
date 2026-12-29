import Link from 'next/link';
import Logo from './Logo';
import {getI18n} from '../lib/locale';

export default async function Footer() {
  const {t} = await getI18n();
  return <footer className="sitefoot">
    <Logo size="sm"/>
    <p>{t('footerBlurb')}</p>
    <nav aria-label={t('collections')}>
      <Link href="/drip">{t('drip')}</Link>
      <Link href="/klassy">{t('klassy')}</Link>
      <Link href="/search">{t('search')}</Link>
    </nav>
  </footer>;
}
