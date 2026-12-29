'use client';
import dynamic from 'next/dynamic';
import useScenePrefs from './useScenePrefs';
import {useI18n} from './Locale';

function ViewerLoading(){
  const {t}=useI18n();
  return <div className="viewer3d grid place-items-center">{t('loading3d')}</div>;
}

const ProductScene=dynamic(()=>import('./ProductScene'),{ssr:false,loading:()=><ViewerLoading/>});

export default function ProductViewer({modelUrl,images,title}){
  const {ready,reduce,mobile,webgl}=useScenePrefs();
  const {t}=useI18n();
  if(!ready) return <div className="viewer3d"/>;
  if(!webgl) return <div className="viewer3d grid place-items-center border border-current/30">{t('no3d')}</div>;
  return <div className="viewer3d" aria-label={t('view3d',{title})}>
    <ProductScene modelUrl={modelUrl} images={images} title={title} reduce={reduce} mobile={mobile}/>
    <p className="viewerhint">{modelUrl?t('dragModel'):t('dragCard')}</p>
  </div>;
}
