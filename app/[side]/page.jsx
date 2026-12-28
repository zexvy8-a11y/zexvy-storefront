import Link from 'next/link';
import Carousel from '../../components/Carousel';
import {notFound} from 'next/navigation';
import {getProducts} from '../../lib/shopify';

export default async function Collection({params}){
  const {side}=await params;
  if(!['drip','klassy'].includes(side)) notFound();
  const products=await getProducts(side);
  return <main className={`min-h-dvh p-5 ${side==='klassy'?'bg-[#12264a] font-serif':''}`}>
    <Link href="/">ZEXVY</Link>
    <h1 className="my-6 text-5xl uppercase">{side}</h1>
    {!products.length && <p>No products yet. Add some to the “{side}” collection in Shopify.</p>}
    {!!products.length && <Carousel products={products}/>}
  </main>
}
