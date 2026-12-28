'use client';
import {useState} from 'react';
import {addLine} from '../app/actions';

export default function Buy({variants}){
  const [pick,setPick]=useState(null),[msg,setMsg]=useState(''),[busy,setBusy]=useState(false);
  async function add(){
    if(!pick) return setMsg('Pick a size first.');
    setBusy(true);setMsg('');
    try{const r=await addLine(pick.id);
      if(r.error) setMsg(r.error); else dispatchEvent(new CustomEvent('cart',{detail:r.cart}));
    }catch{setMsg('Something went wrong. Try again.')}
    setBusy(false);
  }
  const price=(pick??variants[0]).price;
  return <div>
    <p className="text-2xl">{Number(price.amount)?`${price.currencyCode} ${Number(price.amount)}`:'Price coming soon'}</p>
    <div className="my-4 flex flex-wrap gap-2">{variants.map(v=><button key={v.id} disabled={!v.availableForSale} aria-pressed={pick?.id===v.id} onClick={()=>setPick(v)}
      className="border px-4 py-2 disabled:opacity-30 aria-pressed:bg-[#c8ff1f] aria-pressed:text-black">{v.title}</button>)}</div>
    <button onClick={add} disabled={busy||!Number(price.amount)} className="w-full bg-white p-3 text-black">{busy?'Adding…':'Add to cart'}</button>
    <p role="status" className="mt-2">{msg}</p>
  </div>
}
