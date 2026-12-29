'use client';
import {useMemo, useState} from 'react';
import Carousel from './Carousel';
import ProductGrid from './ProductGrid';
import {useI18n} from './Locale';
import {allUnpriced, productPrice} from '../lib/money';
import {matchesFilters, productSizes, uniqueSorted} from '../lib/catalog';

export default function CollectionView({products}) {
  const {t} = useI18n();
  const [type, setType] = useState('');
  const [size, setSize] = useState('');
  const [min, setMin] = useState('');
  const [max, setMax] = useState('');
  const unpriced = allUnpriced(products);
  const types = uniqueSorted(products.map(p => p.productType?.trim() || t('other')));
  const sizes = uniqueSorted(products.flatMap(productSizes));
  const filtered = useMemo(
    () => products.filter(p => matchesFilters(p, {type, size, min: unpriced ? '' : min, max: unpriced ? '' : max}, t('other'))),
    [products, type, size, min, max, unpriced, t]
  );
  const priced = products.map(p => Number(productPrice(p).amount || 0)).filter(n => n > 0);
  const floor = priced.length ? Math.min(...priced) : 0;
  const ceil = priced.length ? Math.max(...priced) : 0;

  return <div className="collectionbody">
    <form className="filters" onSubmit={e => e.preventDefault()}>
      <p className="filtertitle">{t('filters')}</p>
      <label>
        {t('productType')}
        <select value={type} onChange={e => setType(e.target.value)}>
          <option value="">{t('all')}</option>
          {types.map(v => <option key={v} value={v}>{v}</option>)}
        </select>
      </label>
      <label>
        {t('size')}
        <select value={size} onChange={e => setSize(e.target.value)}>
          <option value="">{t('all')}</option>
          {sizes.map(v => <option key={v} value={v}>{v}</option>)}
        </select>
      </label>
      <fieldset disabled={unpriced} className="pricefilter">
        <legend>{t('price')}</legend>
        {unpriced
          ? <p className="filternote">{t('priceSoonFilter')}</p>
          : <>
            <label>{t('min')}<input type="number" min={floor} max={ceil} value={min} onChange={e => setMin(e.target.value)} placeholder={String(floor)}/></label>
            <label>{t('max')}<input type="number" min={floor} max={ceil} value={max} onChange={e => setMax(e.target.value)} placeholder={String(ceil)}/></label>
          </>}
      </fieldset>
      <button type="button" className="btn3d border px-4 py-2" onClick={() => {setType(''); setSize(''); setMin(''); setMax('')}}>{t('clear')}</button>
    </form>
    <p className="resultcount">{filtered.length === 1 ? t('resultOne') : t('results', {n: filtered.length})}</p>
    {!filtered.length && <p className="empty">{t('noMatch')}</p>}
    {!!filtered.length && <Carousel products={filtered}/>}
    {!!filtered.length && <ProductGrid products={filtered}/>}
  </div>;
}
