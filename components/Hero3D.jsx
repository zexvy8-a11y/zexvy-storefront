'use client';
import dynamic from 'next/dynamic';
import Logo from './Logo';
import useScenePrefs from './useScenePrefs';

const HeroScene=dynamic(()=>import('./HeroScene'),{ssr:false,loading:()=>null});

export default function Hero3D(){
  const {ready,reduce,mobile,webgl}=useScenePrefs();
  const show3d=ready&&webgl&&!reduce;
  return <>
    <div className="logo" style={show3d?{opacity:0}:undefined}><Logo href={null} size="lg"/></div>
    {show3d&&<div className="hero3d" aria-hidden="true">
      <HeroScene reduce={reduce} mobile={mobile}/>
    </div>}
  </>;
}
