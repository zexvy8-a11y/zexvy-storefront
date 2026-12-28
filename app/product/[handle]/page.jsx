import Link from 'next/link';
import {notFound} from 'next/navigation';
import {getProduct} from '../../../lib/shopify';
import Buy from '../../../components/Buy';

export default async function Product({params}){
  const p=await getProduct((await params).handle);
  if(!p) notFound();
  return <main className="mx-auto grid max-w-5xl gap-8 p-5 pt-16 md:grid-cols-2">
    <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto">
      {p.images.nodes.length
        ? p.images.nodes.map(i=><img key={i.url} src={i.url} alt={i.altText||p.title} className="w-full shrink-0 snap-center object-cover"/>)
        : <div className="aspect-[4/5] w-full border border-current/30"/>}
    </div>
    <div>
      <Link href="/">ZEXVY</Link>
      <h1 className="my-4 text-4xl">{p.title}</h1>
      <Buy variants={p.variants.nodes}/>
      <p className="my-4">{p.description}</p>
      <details><summary>Size guide (sample, chest cm)</summary><p>S 52 · M 55 · L 58 · XL 61</p></details>
    </div>
  </main>
}
