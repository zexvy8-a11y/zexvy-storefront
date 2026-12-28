'use client';
import {useEffect,useRef} from 'react';
import Link from 'next/link';
import gsap from 'gsap';

const spots=[[7,9],[8,68],[70,8],[78,66],[26,6],[18,66],[60,3],[60,72]];
const sides=[
  {k:'drip',icons:['🔥','⚡','🛹','🎧','👟','🧢','👕','👖'],tag:'Fresh drop'},
  {k:'klassy',icons:['👑','🕰️','🗝️','⛵','🎩','👔','🧥','👞'],tag:'Old money'}
];

export default function Home(){
  const root=useRef(null);
  useEffect(()=>{
    if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx=gsap.context(()=>{
      gsap.timeline()
        .from('.drip',{yPercent:-100,duration:.8,ease:'power4.inOut'})
        .from('.klassy',{yPercent:100,duration:1.2,ease:'power3.inOut'},'<')
        .from('h2 span',{y:80,opacity:0,stagger:.06,duration:.6},'-=.5');
    },root);
    return ()=>ctx.revert();
  },[]);
  return <main ref={root} className="home">
    {sides.map(s=><Link key={s.k} href={`/${s.k}`} className={`side ${s.k}`}>
      <h2>{[...s.k.toUpperCase()].map((c,i)=><span key={i}>{c}</span>)}</h2>
      {s.icons.map((c,i)=><i key={c} aria-hidden className="st" style={{top:spots[i][0]+'%',left:spots[i][1]+'%',animationDelay:-i*.5+'s'}}>{c}</i>)}
      <i className="st tag">{s.tag}</i>
    </Link>)}
    <b className="logo">ZEXVY</b>
  </main>
}
