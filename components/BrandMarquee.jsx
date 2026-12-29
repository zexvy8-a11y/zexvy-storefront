'use client';
import Link from 'next/link';

export default function BrandMarquee({title, brands}) {
  if (!brands?.length) return null;
  const loop = [...brands, ...brands];
  return <section className="brandwall" aria-label={title}>
    <h2>{title}</h2>
    <div className="marqueemask">
      <div className="marquee">
        {loop.map((brand, i) => <Link key={`${brand.handle}-${i}`} href={`/${brand.handle}`} className="brandchip">
          {brand.image?.url
            ? <img src={brand.image.url} alt={brand.image.altText || brand.title}/>
            : <span>{brand.title}</span>}
          <span className="brandname">{brand.title}</span>
        </Link>)}
      </div>
    </div>
  </section>;
}
