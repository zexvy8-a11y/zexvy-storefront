'use client';
import {useMemo, useState} from 'react';
import {addLine} from '../app/actions';
import {useI18n} from './Locale';
import {formatPrice} from '../lib/money';

function optionNames(variants) {
  const names = [];
  for (const variant of variants) {
    for (const option of variant.selectedOptions || []) {
      if (!names.includes(option.name)) names.push(option.name);
    }
  }
  return names;
}

export default function Buy({variants}) {
  const {t} = useI18n();
  const names = useMemo(() => optionNames(variants), [variants]);
  const [picked, setPicked] = useState({});
  const [qty, setQty] = useState(1);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  const pick = !names.length
    ? variants.find(v => v.id === picked._) || null
    : variants.find(v => names.every(name => picked[name] && (v.selectedOptions || []).some(o => o.name === name && o.value === picked[name]))) || null;

  const price = (pick ?? variants[0]).price;
  const priced = !!Number(price.amount);

  function choose(name, value) {
    setPicked(prev => ({...prev, [name]: value}));
  }

  async function add() {
    if (!pick) return setMsg(t('pickSize'));
    setBusy(true); setMsg('');
    try {
      const r = await addLine(pick.id, qty);
      if (r.error) setMsg(r.error); else dispatchEvent(new CustomEvent('cart', {detail: r.cart}));
    } catch { setMsg(t('wentWrong')); }
    setBusy(false);
  }

  return <div>
    <p className="text-2xl">{formatPrice(price, t('priceSoon'))}</p>
    {names.length ? names.map(name => {
      const values = [...new Set(variants.map(v => (v.selectedOptions || []).find(o => o.name === name)?.value).filter(Boolean))];
      return <div key={name} className="my-4">
        <p className="mb-2 text-sm uppercase tracking-widest">{/size/i.test(name) ? t('size') : name}</p>
        <div className="flex flex-wrap gap-2" role="group" aria-label={name}>
          {values.map(value => {
            const available = variants.some(v => v.availableForSale && (v.selectedOptions || []).some(o => o.name === name && o.value === value) && names.every(other => other === name || !picked[other] || (v.selectedOptions || []).some(o => o.name === other && o.value === picked[other])));
            return <button key={value} type="button" disabled={!available} aria-pressed={picked[name] === value} onClick={() => choose(name, value)}
              className="btn3d border px-4 py-2 disabled:opacity-30 aria-pressed:bg-[#c8ff1f] aria-pressed:text-black">{value}</button>;
          })}
        </div>
      </div>;
    }) : <div className="my-4 flex flex-wrap gap-2" role="group" aria-label={t('size')}>{variants.map(v =>
      <button key={v.id} type="button" disabled={!v.availableForSale} aria-pressed={pick?.id === v.id} onClick={() => setPicked({_: v.id})}
        className="btn3d border px-4 py-2 disabled:opacity-30 aria-pressed:bg-[#c8ff1f] aria-pressed:text-black">{v.title}</button>)}</div>}
    <div className="qtyrow" role="group" aria-label={t('qty')}>
      <button type="button" className="btn3d border px-4 py-2" onClick={() => setQty(n => Math.max(1, n - 1))} aria-label={t('decrease')}>−</button>
      <span>{qty}</span>
      <button type="button" className="btn3d border px-4 py-2" onClick={() => setQty(n => Math.min(10, n + 1))} aria-label={t('increase')}>+</button>
    </div>
    <button onClick={add} disabled={busy || !priced} className="btn3d w-full bg-white p-3 text-black disabled:opacity-40">{busy ? t('adding') : t('addToCart')}</button>
    <p role="status" className="mt-2">{msg}</p>
  </div>;
}
