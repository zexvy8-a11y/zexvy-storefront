'use client';
import {useRef} from 'react';
import Link from 'next/link';
import Tilt from './Tilt';
import {useI18n} from './Locale';
import {formatPrice, productPrice} from '../lib/money';

export default function ProductRail({title, products}) {
  const rail = useRef(null);
  const {t} = useI18n();
  if (!products?.length) return null;
  const scroll = dir => rail.current?.scrollBy({left: dir * Math.min(rail.current.clientWidth * 0.8, 360), behavior: 'smooth'});
  return <section className="rail">
    <div className="railhead">
      <h2>{title}</h2>
      <div className="railnav">
        <button type="button" className="btn3d border px-4 py-2" onClick={() => scroll(-1)} aria-label={t('prev')}>‹</button>
        <button type="button" className="btn3d border px-4 py-2" onClick={() => scroll(1)} aria-label={t('next')}>›</button>
      </div>
    </div>
    <div ref={rail} className="railtrack" tabIndex={0}>
      {products.map(p => {
        const price = productPrice(p);
        return <Link key={p.id} href={`/product/${p.handle}`} className="railcard">
          <Tilt className="shot" max={8}>
            {p.featuredImage
              ? <img src={p.featuredImage.url} alt={p.featuredImage.altText || p.title}/>
              : <span className="blank">ZEXVY</span>}
          </Tilt>
          <p className="railname">{p.title}</p>
          <p className="railprice">{!p.availableForSale ? t('soldOut') : formatPrice(price, t('priceSoon'))}</p>
        </Link>;
      })}
    </div>
  </section>;
}
