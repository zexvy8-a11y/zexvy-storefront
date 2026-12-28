import Carousel from '../../components/Carousel';
import Parallax from '../../components/Parallax';
import {notFound} from 'next/navigation';
import {getProducts} from '../../lib/shopify';

export async function generateMetadata({params}){
  const {side}=await params;
  if(!['drip','klassy'].includes(side)) return {title:'Collection'};
  return {title:side==='drip'?'Drip':'Klassy',description:side==='drip'?'Drip streetwear from Zexvy in Riyadh.':'Klassy old-money pieces from Zexvy in Riyadh.'};
}

export default async function Collection({params}){
  const {side}=await params;
  if(!['drip','klassy'].includes(side)) notFound();
  const products=await getProducts(side);
  return <Parallax>
    <main id="content" className={`collection min-h-dvh p-5 pt-20 ${side==='klassy'?'bg-[#12264a] font-serif':''}`}>
      <div className="parallax-orb" data-depth="18" aria-hidden="true"/>
      <h1 className="my-6 text-5xl uppercase">{side}</h1>
      {!products.length && <p>No products yet. Add some to the “{side}” collection in Shopify.</p>}
      {!!products.length && <Carousel products={products}/>}
    </main>
  </Parallax>;
}
