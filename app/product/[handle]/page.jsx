import {notFound} from 'next/navigation';
import {getProduct, getRelatedProducts} from '../../../lib/shopify';
import {glbUrl} from '../../../lib/media';
import {getI18n} from '../../../lib/locale';
import {isPriced, productPrice} from '../../../lib/money';
import Buy from '../../../components/Buy';
import ProductMedia from '../../../components/ProductMedia';
import Parallax from '../../../components/Parallax';
import SizeGuide from '../../../components/SizeGuide';
import ProductRail from '../../../components/ProductRail';

export async function generateMetadata({params}) {
  const p = await getProduct((await params).handle);
  if (!p) return {title: 'Product'};
  const text = (p.description || '').replace(/\s+/g, ' ').trim();
  const image = p.featuredImage?.url || p.images?.nodes?.[0]?.url;
  const alt = p.featuredImage?.altText || p.images?.nodes?.[0]?.altText || p.title;
  return {
    title: p.title,
    description: text ? text.slice(0, 160) : `${p.title} from Zexvy.`,
    openGraph: {
      title: p.title,
      description: text ? text.slice(0, 160) : `${p.title} from Zexvy.`,
      type: 'website',
      images: image ? [{url: image, alt}] : undefined
    },
    twitter: {card: 'summary_large_image', title: p.title, images: image ? [image] : undefined}
  };
}

export default async function Product({params}) {
  const p = await getProduct((await params).handle);
  if (!p) notFound();
  const {t} = await getI18n();
  const related = await getRelatedProducts(p);
  const price = productPrice(p);
  const image = p.featuredImage?.url || p.images?.nodes?.[0]?.url;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.title,
    description: p.description || p.title,
    image: image ? [image] : undefined,
    brand: p.vendor ? {'@type': 'Brand', name: p.vendor} : undefined,
    offers: {
      '@type': 'Offer',
      priceCurrency: price.currencyCode || 'SAR',
      price: String(Number(price.amount || 0)),
      availability: p.variants?.nodes?.some(v => v.availableForSale) ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      url: `https://zexvy.netlify.app/product/${p.handle}`
    }
  };
  return <Parallax>
    <main id="content" className="product mx-auto grid max-w-5xl gap-8 p-5 pt-28 md:grid-cols-2">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd)}}/>
      <div className="parallax-orb" data-depth="14" aria-hidden="true"/>
      <ProductMedia title={p.title} images={(p.images?.nodes ?? []).map(img => ({...img, altText: img.altText || p.title}))} modelUrl={glbUrl(p)}/>
      <div>
        <h1 className="my-4 text-4xl">{p.title}</h1>
        <Buy variants={p.variants.nodes}/>
        <p className="my-4">{p.description}</p>
        <SizeGuide product={p}/>
        {!isPriced(price) && <p className="mt-3 text-sm opacity-70">{t('priceSoon')}</p>}
      </div>
    </main>
    {!!related.length && <div className="related mx-auto max-w-5xl px-5 pb-16">
      <ProductRail title={t('youMayLike')} products={related}/>
    </div>}
  </Parallax>;
}
