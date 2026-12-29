import Link from 'next/link';
import Logo from '../components/Logo';
import {getI18n} from '../lib/locale';

export default async function NotFound() {
  const {t} = await getI18n();
  return <main id="content" className="mx-auto max-w-xl p-8 pt-24 text-center">
    <Logo href={null} size="lg"/>
    <h1 className="mt-8 text-4xl">{t('notFound')}</h1>
    <p className="mt-3 opacity-80">{t('notFoundBody')}</p>
    <p className="mt-8 flex justify-center gap-4">
      <Link href="/drip" className="btn3d border px-5 py-2">{t('shopDripCta')}</Link>
      <Link href="/klassy" className="btn3d border px-5 py-2">{t('shopKlassyCta')}</Link>
    </p>
  </main>;
}
