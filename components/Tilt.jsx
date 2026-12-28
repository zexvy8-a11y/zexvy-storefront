'use client';
import {useRef} from 'react';

export default function Tilt({children, className='', max=9}){
  const ref=useRef(null);
  function reset(){
    const el=ref.current; if(!el) return;
    el.style.transform='perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0)';
  }
  function move(e){
    if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if(matchMedia('(pointer: coarse)').matches) return;
    const el=ref.current; if(!el) return;
    const r=el.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width-.5;
    const y=(e.clientY-r.top)/r.height-.5;
    el.style.transform=`perspective(900px) rotateX(${(-y*max).toFixed(2)}deg) rotateY(${(x*max).toFixed(2)}deg) translateZ(12px)`;
  }
  return <div ref={ref} className={`tilt ${className}`.trim()} onPointerMove={move} onPointerLeave={reset}>{children}</div>;
}
