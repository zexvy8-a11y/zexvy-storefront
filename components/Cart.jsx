'use client';
import {useEffect,useState} from 'react';
import {getCart,removeLine} from '../app/actions';

export default function Cart(){
  const [open,setOpen]=useState(false),[cart,setCart]=useState(null);
  useEffect(()=>{
    getCart().then(setCart).catch(()=>{});
    const on=e=>{setCart(e.detail);setOpen(true)};
    addEventListener('cart',on);return()=>removeEventListener('cart',on);
  },[]);
  const lines=cart?.lines.nodes??[];
  return <>
    <button onClick={()=>setOpen(true)} className="fixed right-3 top-3 z-20 bg-white px-4 py-2 text-black">Cart ({lines.reduce((n,l)=>n+l.quantity,0)})</button>
    {open&&<aside className="fixed inset-y-0 right-0 z-30 w-[min(360px,92%)] overflow-auto bg-white p-5 text-black">
      <button onClick={()=>setOpen(false)}>Close ✕</button>
      {!lines.length&&<p className="mt-6">Your cart is empty.</p>}
      {lines.map(l=><p key={l.id} className="mt-4 flex justify-between gap-3">
        <span>{l.merchandise.product.title} · {l.merchandise.title} × {l.quantity}</span>
        <button onClick={()=>removeLine(l.id).then(setCart)}>Remove</button></p>)}
      {!!lines.length&&<>
        <p className="mt-6 font-bold">{cart.cost.subtotalAmount.currencyCode} {Number(cart.cost.subtotalAmount.amount)}</p>
        <a href={cart.checkoutUrl} className="mt-4 block bg-black p-3 text-center text-white">Checkout</a></>}
    </aside>}
  </>
}
