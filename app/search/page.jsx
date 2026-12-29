import ProductGrid from '../../components/ProductGrid';
import Parallax from '../../components/Parallax';
import {searchProducts} from '../../lib/shopify';
import {getI18n} from '../../lib/locale';

export async function generateMetadata({searchParams}) {
  const q = (await searchParams)?.q || '';
  return {title: q ? `Search: ${q}` : 'Search'};
}

export default async function SearchPage({searchParams}) {
  const q = String((await searchParams)?.q || '').trim();
  const {t} = await getI18n();
  const products = q ? await searchProducts(q) : [];
  return <Parallax>
    <main id="content" className="collection min-h-dvh p-5 pt-28">
      <div className="parallax-orb" data-depth="18" aria-hidden="true"/>
      <h1 className="my-6 text-5xl">{t('searchTitle')}</h1>
      {!q && <p>{t('searchEmpty')}</p>}
      {!!q && !products.length && <p>{t('searchNone', {q})}</p>}
      {!!products.length && <>
        <p className="resultcount">{products.length === 1 ? t('resultOne') : t('results', {n: products.length})}</p>
        <ProductGrid products={products}/>
      </>}
    </main>
  </Parallax>;
}
