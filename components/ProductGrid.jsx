'use client';
import Link from 'next/link';
import Tilt from './Tilt';
import {useI18n} from './Locale';
import {formatPrice, productPrice} from '../lib/money';

export default function ProductGrid({products}) {
  const {t} = useI18n();
  if (!products?.length) return <p className="empty">{t('noMatch')}</p>;
  return <ul className="productgrid">
    {products.map(p => {
      const price = productPrice(p);
      return <li key={p.id}>
        <Link href={`/product/${p.handle}`} className="gridcard">
          <Tilt className="shot" max={7}>
            {p.featuredImage
              ? <img src={p.featuredImage.url} alt={p.featuredImage.altText || p.title}/>
              : <span className="blank">ZEXVY</span>}
          </Tilt>
          <p>{p.title}</p>
          <p>{!p.availableForSale ? t('soldOut') : formatPrice(price, t('priceSoon'))}</p>
        </Link>
      </li>;
    })}
  </ul>;
}
