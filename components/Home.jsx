import {getBrandCollections, getNewestProducts, getTrendingProducts} from '../lib/shopify';
import {getI18n} from '../lib/locale';
import HomeHero from './HomeHero';
import ProductRail from './ProductRail';
import BrandMarquee from './BrandMarquee';

export default async function Home() {
  const {t} = await getI18n();
  const [newest, trending, brands] = await Promise.all([
    getNewestProducts(12),
    getTrendingProducts(12),
    getBrandCollections()
  ]);
  return <main id="content" className="homepage">
    <HomeHero/>
    <ProductRail title={t('newIn')} products={newest}/>
    <ProductRail title={t('trending')} products={trending}/>
    <BrandMarquee title={t('brands')} brands={brands}/>
  </main>;
}
