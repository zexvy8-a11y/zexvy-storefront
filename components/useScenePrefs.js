'use client';
import {useEffect,useState} from 'react';

function webglAvailable(){
  try{
    const canvas=document.createElement('canvas');
    return !!(canvas.getContext('webgl')||canvas.getContext('experimental-webgl'));
  }catch{
    return false;
  }
}

export default function useScenePrefs(){
  const [prefs,setPrefs]=useState({ready:false,reduce:false,mobile:false,webgl:true});
  useEffect(()=>{
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mobile=matchMedia('(max-width: 768px), (pointer: coarse)').matches;
    setPrefs({ready:true,reduce,mobile,webgl:webglAvailable()});
  },[]);
  return prefs;
}
