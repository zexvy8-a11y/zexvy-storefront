'use client';
import {useRef} from 'react';
import ProductViewer from './ProductViewer';
import Tilt from './Tilt';
import {useI18n} from './Locale';

export default function ProductMedia({title,images,modelUrl}){
  const gallery=useRef(null), drag=useRef(null);
  const {t}=useI18n();
  return <div>
    <ProductViewer modelUrl={modelUrl} images={images} title={title}/>
    <p className="mt-4 mb-2 text-sm opacity-70">{t('photos')}</p>
    <div
      ref={gallery}
      className="gallery flex snap-x snap-mandatory gap-3 overflow-x-auto"
      tabIndex={0}
      aria-label={t('photosHint',{title})}
      onKeyDown={e=>{
        if(e.key==='ArrowRight') gallery.current?.scrollBy({left:gallery.current.clientWidth,behavior:'smooth'});
        if(e.key==='ArrowLeft') gallery.current?.scrollBy({left:-gallery.current.clientWidth,behavior:'smooth'});
      }}
      onPointerDown={e=>{
        drag.current={x:e.clientX,left:gallery.current.scrollLeft};
        gallery.current.setPointerCapture(e.pointerId);
      }}
      onPointerMove={e=>{
        if(!drag.current) return;
        gallery.current.scrollLeft=drag.current.left-(e.clientX-drag.current.x);
      }}
      onPointerUp={()=>{drag.current=null}}
    >
      {images.length
        ? images.map(i=><Tilt key={i.url} className="shot snap-center" max={7}>
            <img src={i.url} alt={i.altText||title} draggable={false}/>
          </Tilt>)
        : <div className="shot aspect-[4/5] w-full"><span className="blank">ZEXVY</span></div>}
    </div>
  </div>;
}
