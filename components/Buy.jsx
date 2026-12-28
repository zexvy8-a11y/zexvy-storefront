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
  const priced=!!Number(price.amount);
  return <div>
    <p className="text-2xl">{priced?`${price.currencyCode} ${Number(price.amount)}`:'Price coming soon'}</p>
    <div className="my-4 flex flex-wrap gap-2" role="group" aria-label="Size">{variants.map(v=><button key={v.id} disabled={!v.availableForSale} aria-pressed={pick?.id===v.id} onClick={()=>setPick(v)}
      className="btn3d border px-4 py-2 disabled:opacity-30 aria-pressed:bg-[#c8ff1f] aria-pressed:text-black">{v.title}</button>)}</div>
    <button onClick={add} disabled={busy||!priced} className="btn3d w-full bg-white p-3 text-black disabled:opacity-40">{busy?'Adding…':'Add to cart'}</button>
    <p role="status" className="mt-2">{msg}</p>
  </div>
}
