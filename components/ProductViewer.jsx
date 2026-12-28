'use client';
import dynamic from 'next/dynamic';
import useScenePrefs from './useScenePrefs';

const ProductScene=dynamic(()=>import('./ProductScene'),{ssr:false,loading:()=><div className="viewer3d grid place-items-center">Loading 3D…</div>});

export default function ProductViewer({modelUrl,images,title}){
  const {ready,reduce,mobile,webgl}=useScenePrefs();
  if(!ready) return <div className="viewer3d"/>;
  if(!webgl) return <div className="viewer3d grid place-items-center border border-current/30">3D is unavailable on this device. Swipe the photos below.</div>;
  return <div className="viewer3d" aria-label={`${title} 3D view. Drag to rotate.`}>
    <ProductScene modelUrl={modelUrl} images={images} title={title} reduce={reduce} mobile={mobile}/>
    <p className="viewerhint">{modelUrl?'Drag to rotate the 3D model':'Drag to rotate the photo card'}</p>
  </div>;
}
