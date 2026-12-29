'use client';
import {useEffect,useRef,useState} from 'react';
import {useRouter} from 'next/navigation';
import Tilt from './Tilt';
import {useI18n} from './Locale';
import {formatPrice, productPrice} from '../lib/money';

export default function Carousel({products}){
  const {t}=useI18n();
  const [pos,setPos]=useState(0),start=useRef(null),router=useRouter(),n=products.length;
  useEffect(()=>{setPos(0)},[products]);
  const go=d=>setPos(p=>((p+d)%n+n)%n);
  const p=products[pos%n] || products[0];
  if(!p) return null;
  return <section>
    <div className="ring" tabIndex={0} aria-label={t('carousel')}
      onKeyDown={e=>{if(e.key==='ArrowLeft')go(-1);if(e.key==='ArrowRight')go(1);if(e.key==='Enter')router.push(`/product/${p.handle}`)}}
      onPointerDown={e=>{start.current={x:e.clientX,i:e.target.closest('[data-i]')?.dataset.i};e.currentTarget.setPointerCapture(e.pointerId)}}
      onPointerUp={e=>{const s=start.current;if(!s)return;const d=e.clientX-s.x;
        if(Math.abs(d)>30) go(-(Math.sign(d)*Math.max(1,Math.round(Math.abs(d)/200))));
        else if(s.i!=null){Number(s.i)===pos?router.push(`/product/${p.handle}`):setPos(Number(s.i))}}}>
      {products.map((x,i)=>{
        const o=((i-pos+n+Math.floor(n/2))%n)-Math.floor(n/2);
        if(Math.abs(o)>2) return null;
        const card=<div className="shot">
          {x.featuredImage?<img draggable={false} src={x.featuredImage.url} alt={x.featuredImage.altText||x.title}/>:<span className="blank">ZEXVY</span>}
        </div>;
        return <div key={x.id} data-i={i} className="it" style={{transform:`translateX(${o*68}%) rotateY(${-o*28}deg) rotate(${o*7}deg) scale(${1-Math.abs(o)*.25})`,zIndex:5-Math.abs(o),opacity:1-Math.abs(o)*.25}}>
          {o===0?<Tilt max={12}>{card}</Tilt>:card}
        </div>})}
    </div>
    <div key={p.id} className="info" aria-live="polite"><p>{p.title}</p><p>{!p.availableForSale?t('soldOut'):formatPrice(productPrice(p), t('priceSoon'))}</p></div>
    <div className="flex justify-center gap-3">
      <button className="btn3d border px-6 py-2" onClick={()=>go(-1)} aria-label={t('prev')}>‹</button>
      <button className="btn3d border px-6 py-2" onClick={()=>go(1)} aria-label={t('next')}>›</button>
    </div>
  </section>
}
