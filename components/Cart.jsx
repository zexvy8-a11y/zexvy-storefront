'use client';
import {useEffect,useRef,useState} from 'react';
import {getCart,removeLine} from '../app/actions';

export default function Cart(){
  const [open,setOpen]=useState(false),[cart,setCart]=useState(null);
  const closeRef=useRef(null), drawer=useRef(null);
  useEffect(()=>{
    getCart().then(setCart).catch(()=>{});
    const on=e=>{setCart(e.detail);setOpen(true)};
    addEventListener('cart',on);return()=>removeEventListener('cart',on);
  },[]);
  useEffect(()=>{
    if(!open) return;
    closeRef.current?.focus();
    const onKey=e=>{
      if(e.key==='Escape') setOpen(false);
      if(e.key!=='Tab'||!drawer.current) return;
      const nodes=[...drawer.current.querySelectorAll('button,a[href]')];
      if(!nodes.length) return;
      const first=nodes[0], last=nodes[nodes.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
    };
    addEventListener('keydown',onKey);
    return ()=>removeEventListener('keydown',onKey);
  },[open]);
  const lines=cart?.lines.nodes??[];
  return <>
    <button onClick={()=>setOpen(true)} className="btn3d cartbtn" aria-expanded={open} aria-controls="cart-drawer">Cart ({lines.reduce((n,l)=>n+l.quantity,0)})</button>
    {open&&<>
      <button className="cartmask" aria-label="Close cart" onClick={()=>setOpen(false)}/>
      <aside ref={drawer} id="cart-drawer" className="cartdrawer" role="dialog" aria-modal="true" aria-label="Cart">
        <button ref={closeRef} onClick={()=>setOpen(false)}>Close ✕</button>
        {!lines.length&&<p className="mt-6">Your cart is empty.</p>}
        {lines.map(l=><p key={l.id} className="mt-4 flex justify-between gap-3">
          <span>{l.merchandise.product.title} · {l.merchandise.title} × {l.quantity}</span>
          <button className="underline" onClick={()=>removeLine(l.id).then(setCart)}>Remove</button></p>)}
        {!!lines.length&&<>
          <p className="mt-6 font-bold">{cart.cost.subtotalAmount.currencyCode} {Number(cart.cost.subtotalAmount.amount)}</p>
          <a href={cart.checkoutUrl} className="btn3d mt-4 block bg-black p-3 text-center text-white">Checkout</a></>}
      </aside>
    </>}
  </>
}
