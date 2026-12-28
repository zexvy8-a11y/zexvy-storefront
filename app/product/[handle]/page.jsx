import {notFound} from 'next/navigation';
import {getProduct} from '../../../lib/shopify';
import {glbUrl} from '../../../lib/media';
import Buy from '../../../components/Buy';
import ProductMedia from '../../../components/ProductMedia';
import Parallax from '../../../components/Parallax';

export async function generateMetadata({params}){
  const p=await getProduct((await params).handle);
  if(!p) return {title:'Product'};
  const text=(p.description||'').replace(/\s+/g,' ').trim();
  return {title:p.title,description:text?text.slice(0,160):`${p.title} from Zexvy.`};
}

export default async function Product({params}){
  const p=await getProduct((await params).handle);
  if(!p) notFound();
  return <Parallax>
    <main id="content" className="product mx-auto grid max-w-5xl gap-8 p-5 pt-20 md:grid-cols-2">
      <div className="parallax-orb" data-depth="14" aria-hidden="true"/>
      <ProductMedia title={p.title} images={p.images?.nodes??[]} modelUrl={glbUrl(p)}/>
      <div>
        <h1 className="my-4 text-4xl">{p.title}</h1>
        <Buy variants={p.variants.nodes}/>
        <p className="my-4">{p.description}</p>
        <details><summary>Size guide (sample, chest cm)</summary><p>S 52 · M 55 · L 58 · XL 61</p></details>
      </div>
    </main>
  </Parallax>;
}
