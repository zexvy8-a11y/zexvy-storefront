'use client';
import {useEffect} from 'react';
import Lenis from 'lenis';
export default function Smooth(){
  useEffect(()=>{
    if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const l=new Lenis({autoRaf:true});return ()=>l.destroy();
  },[]);
  return null;
}
