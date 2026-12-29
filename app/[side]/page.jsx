import CollectionView from '../../components/CollectionView';
import Parallax from '../../components/Parallax';
import {notFound} from 'next/navigation';
import {getCollection} from '../../lib/shopify';
import {getI18n} from '../../lib/locale';

export async function generateMetadata({params}) {
  const {side} = await params;
  const collection = await getCollection(side);
  if (!collection) return {title: 'Collection'};
  const title = collection.title || side;
  return {
    title,
    description: collection.description || `${title} from Zexvy in Riyadh.`,
    openGraph: collection.image?.url ? {images: [{url: collection.image.url, alt: collection.image.altText || title}]} : undefined
  };
}

export default async function Collection({params}) {
  const {side} = await params;
  const collection = await getCollection(side);
  if (!collection) notFound();
  const {t} = await getI18n();
  const klassy = side === 'klassy';
  return <Parallax>
    <main id="content" className={`collection min-h-dvh p-5 pt-28 ${klassy ? 'bg-[#12264a] font-serif' : ''}`}>
      <div className="parallax-orb" data-depth="18" aria-hidden="true"/>
      <h1 className="my-6 text-5xl uppercase">{collection.title || side}</h1>
      {!collection.products.length && <p>{t('noProducts')} {t('addCollection', {name: side})}</p>}
      {!!collection.products.length && <CollectionView products={collection.products}/>}
    </main>
  </Parallax>;
}
