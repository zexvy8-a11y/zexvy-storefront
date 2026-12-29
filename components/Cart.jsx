'use client';
import {useEffect, useRef, useState} from 'react';
import {getCart, removeLine, updateLine} from '../app/actions';
import {useI18n} from './Locale';

export default function Cart() {
  const {t} = useI18n();
  const [open, setOpen] = useState(false), [cart, setCart] = useState(null);
  const closeRef = useRef(null), drawer = useRef(null);
  useEffect(() => {
    getCart().then(setCart).catch(() => {});
    const on = e => { setCart(e.detail); setOpen(true); };
    addEventListener('cart', on); return () => removeEventListener('cart', on);
  }, []);
  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = e => {
      if (e.key === 'Escape') setOpen(false);
      if (e.key !== 'Tab' || !drawer.current) return;
      const nodes = [...drawer.current.querySelectorAll('button,a[href]')];
      if (!nodes.length) return;
      const first = nodes[0], last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open]);
  const lines = cart?.lines.nodes ?? [];
  async function changeQty(line, quantity) {
    if (quantity < 1) return setCart(await removeLine(line.id));
    setCart(await updateLine(line.id, quantity));
  }
  return <>
    <button onClick={() => setOpen(true)} className="btn3d cartbtn" aria-expanded={open} aria-controls="cart-drawer">{t('cart')} ({lines.reduce((n, l) => n + l.quantity, 0)})</button>
    {open && <>
      <button className="cartmask" aria-label={t('closeCart')} onClick={() => setOpen(false)}/>
      <aside ref={drawer} id="cart-drawer" className="cartdrawer" role="dialog" aria-modal="true" aria-label={t('cart')}>
        <button ref={closeRef} onClick={() => setOpen(false)}>{t('close')} ✕</button>
        {!lines.length && <p className="mt-6">{t('emptyCart')}</p>}
        {lines.map(l => <div key={l.id} className="cartline">
          <p>{l.merchandise.product.title} · {l.merchandise.title}</p>
          <div className="qtyrow">
            <button type="button" className="btn3d border px-3 py-1" onClick={() => changeQty(l, l.quantity - 1)} aria-label={t('decrease')}>−</button>
            <span>{l.quantity}</span>
            <button type="button" className="btn3d border px-3 py-1" onClick={() => changeQty(l, l.quantity + 1)} aria-label={t('increase')}>+</button>
            <button className="underline" onClick={() => removeLine(l.id).then(setCart)}>{t('remove')}</button>
          </div>
        </div>)}
        {!!lines.length && <>
          <p className="mt-6 font-bold">{cart.cost.subtotalAmount.currencyCode} {Number(cart.cost.subtotalAmount.amount)}</p>
          <a href={cart.checkoutUrl} className="btn3d mt-4 block bg-black p-3 text-center text-white">{t('checkout')}</a></>}
      </aside>
    </>}
  </>;
}
