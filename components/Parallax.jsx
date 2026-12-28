'use client';
import {useEffect,useRef} from 'react';

export default function Parallax({children, className=''}){
  const ref=useRef(null);
  useEffect(()=>{
    if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if(matchMedia('(pointer: coarse)').matches) return;
    const el=ref.current; if(!el) return;
    const layers=[...el.querySelectorAll('[data-depth]')];
    const onMove=e=>{
      const x=(e.clientX/window.innerWidth-.5);
      const y=(e.clientY/window.innerHeight-.5);
      layers.forEach(layer=>{
        const d=Number(layer.dataset.depth)||0;
        layer.style.transform=`translate3d(${(-x*d).toFixed(1)}px, ${(-y*d).toFixed(1)}px, 0)`;
      });
    };
    window.addEventListener('pointermove',onMove,{passive:true});
    return ()=>window.removeEventListener('pointermove',onMove);
  },[]);
  return <div ref={ref} className={className}>{children}</div>;
}
